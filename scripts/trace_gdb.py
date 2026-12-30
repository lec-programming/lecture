"""gdb 안에서 도는 스크립트. C 프로그램을 한 줄씩 실행하며 변수와 출력을 기록한다.

직접 부르지 않고 scripts/trace.sh로 쓴다. 결과는 CodeTrace 컴포넌트가 읽는 JSON이다.

한 단계는 "방금 실행한 줄"과 "그 뒤의 상태"다.
  line    방금 실행한 줄 번호
  frames  함수마다의 변수 (바깥 함수부터). 아직 선언하지 않은 변수는 넣지 않는다
  returned  함수를 끝내는 `}`를 실행했을 때, 그 함수가 돌려준 값
  gone    방금 사라진 변수의 마지막 값. 루프를 끝낸 for의 i가 얼마였는지 알려 준다
  crash   이 줄에서 프로그램이 강제로 끝났다
  out     지금까지 터미널에 보이는 글자. 키보드로 친 줄도 읽힌 순간에 끼워 넣는다

포인터를 쓰는 프로그램이면 변수마다 두 가지를 더 적는다.
  at      변수가 놓인 주소
  to      포인터가 가리키는 변수 (함수의 깊이, 이름, 배열이면 칸 번호). 배열의 끝을 막 지났으면
          칸 번호가 칸 수와 같다
  text    문자열 상수를 가리키는 포인터면 그 글자들
  links   구조체나 배열 속의 포인터가 가리키는 변수. {"next": …}, 구조체 배열이면 {"1.next": …}

구조체의 값은 {멤버: 값}으로 적는다. malloc을 쓰는 프로그램이면 단계마다 빌린 메모리를 적는다.
  heap    [{name, type, value, at, links, freed}]. 가리키는 곳(to)의 깊이는 -1이다
"""

import json
import os
import re

import gdb

SOURCE = os.environ["TRACE_SOURCE"]
OUTPUT = os.environ["TRACE_OUTPUT"]
STDIN = os.environ.get("TRACE_STDIN", "/dev/null")
MAX_STEPS = int(os.environ.get("TRACE_MAX_STEPS", "300"))
STDOUT = "/tmp/trace.stdout"
# 문자열을 배우는 주제 07부터는 글자 배열도 `\0`까지 칸으로 그린다. 실습은 모두 그 뒤에 한다.
TOPIC = re.search(r"topic-(\d+)", os.environ["TRACE_NAME"])
CELLS = TOPIC is None or int(TOPIC.group(1)) >= 7

with open(SOURCE, encoding="utf-8") as f:
    code = f.read().split("\n")


# trace_heap.c가 아직 값을 넣지 않은 자리에 채워 둔 바이트
UNSET = 0xA5


def is_unset(value):
    size = value.type.sizeof
    if value.address is None or "alloc(" not in "".join(code):
        return False
    return bytes(gdb.selected_inferior().read_memory(int(value.address), size)) == bytes([UNSET]) * size


def text_of(value, inner=False):
    """값을 C 코드에 적는 모양으로 바꾼다. inner는 구조체 안이라는 뜻이고, 글자 배열을 문자열로 적는다."""
    kind = value.type.strip_typedefs()
    if kind.code == gdb.TYPE_CODE_STRUCT:
        return {field.name: text_of(value[field], True) for field in kind.fields()}
    if is_unset(value) and kind.code != gdb.TYPE_CODE_ARRAY:
        return "?"
    if kind.code == gdb.TYPE_CODE_ARRAY:
        if kind.target().strip_typedefs().sizeof == 1 and (inner or not CELLS):
            if is_unset(value):
                return "?"
            return '"' + value.string(errors="replace").split("\0")[0] + '"'
        low, high = kind.range()
        return [text_of(value[i], inner) for i in range(low, high + 1)]
    if kind.code == gdb.TYPE_CODE_FLT:
        # float은 유효 숫자 6자리, double은 15자리까지만 믿을 수 있다.
        return "%.*g" % (6 if kind.sizeof == 4 else 15, float(value))
    if kind.code == gdb.TYPE_CODE_INT and kind.sizeof == 1:
        code = int(value) & 0xFF
        if code == 10:
            return r"'\n'"
        if code == 0 and CELLS:
            return r"'\0'"
        return repr(chr(code)) if 32 <= code < 127 else str(int(value))
    if kind.code == gdb.TYPE_CODE_PTR:
        return hex(int(value)) if int(value) else "NULL"
    return str(value)


def owner_of(frame, value):
    """매개변수로 받은 배열이 바깥 함수의 어느 배열인지 찾는다. (함수의 깊이, 이름, 배열)"""
    outer = []
    frame = frame.older()
    while frame and frame.is_valid() and frame.function():
        outer.insert(0, frame)
        frame = frame.older()
    for depth, where in enumerate(outer):
        block = where.block()
        while block and not block.is_global and not block.is_static:
            for symbol in block:
                if not symbol.is_variable or symbol.type.strip_typedefs().code != gdb.TYPE_CODE_ARRAY:
                    continue
                array = symbol.value(where)
                if int(array.address) == int(value):
                    return depth, symbol.name, array
            if block.function:
                break
            block = block.superblock
    return None


walked = {}  # 포인터가 마지막으로 가리킨 배열. (함수의 깊이, 이름) → 가리킨 곳


blocks = []  # 예제가 빌린 메모리. trace_heap.c의 기록에서 읽는다
kinds = {}  # 빌린 메모리에 담는 타입. 그곳을 가리킨 포인터의 타입으로 알아낸다


def read_blocks():
    """trace_heap.c가 남긴 기록을 읽는다. 같은 자리를 다시 빌렸으면 새것만 남긴다."""
    try:
        count = int(gdb.parse_and_eval("*(long*)&trace_count"))
    except gdb.error:
        return
    blocks.clear()
    for i in range(count):
        at, size, freed = (int(gdb.parse_and_eval(f"((long*)&trace_blocks)[{i * 3 + k}]")) for k in range(3))
        for old in [b for b in blocks if b["at"] == at]:
            blocks.remove(old)
        blocks.append({"id": i + 1, "at": at, "size": size, "freed": bool(freed)})


def block_of(pointer):
    for block in blocks:
        if block["at"] <= int(pointer) < block["at"] + block["size"]:
            return block
    return None


def learn(value):
    """포인터들을 따라가며 빌린 메모리에 무엇을 담는지 알아낸다."""
    kind = value.type.strip_typedefs()
    if kind.code == gdb.TYPE_CODE_STRUCT:
        for field in kind.fields():
            learn(value[field])
    elif kind.code == gdb.TYPE_CODE_ARRAY and kind.target().strip_typedefs().sizeof > 1:
        for i in range(*kind.range()):
            learn(value[i])
    elif kind.code == gdb.TYPE_CODE_PTR and int(value) and kind.target().sizeof > 0:
        block = block_of(value)
        if block and block["at"] == int(value) and (block["id"], block["at"]) not in kinds:
            if kind.target().strip_typedefs().code == gdb.TYPE_CODE_VOID:
                return
            kinds[(block["id"], block["at"])] = kind.target()
            if not block["freed"]:
                for i in range(block["size"] // kind.target().sizeof):
                    if not is_unset(value[i]):
                        learn(value[i])


def value_in(block):
    """빌린 메모리를 배열이나 값 하나로 읽는다."""
    kind = kinds.get((block["id"], block["at"]))
    if kind is None:
        return None
    count = block["size"] // kind.sizeof
    if count > 1:
        kind = kind.array(count - 1)
    return gdb.Value(block["at"]).cast(kind.pointer()).dereference()


def links_of(frame, value, path=""):
    """구조체나 배열 속에 든 포인터가 가리키는 곳을 모은다."""
    kind = value.type.strip_typedefs()
    found = {}
    if kind.code == gdb.TYPE_CODE_STRUCT:
        for field in kind.fields():
            found.update(links_of(frame, value[field], f"{path}.{field.name}".strip(".")))
    elif kind.code == gdb.TYPE_CODE_ARRAY and kind.target().strip_typedefs().sizeof > 1:
        low, high = kind.range()
        for i in range(low, high + 1):
            found.update(links_of(frame, value[i], f"{path}.{i}".strip(".")))
    elif kind.code == gdb.TYPE_CODE_PTR and path and int(value) and not is_unset(value):
        target = target_of(frame, value, path)
        if target:
            found[path] = target
    return found


def heap(frame):
    """지금까지 빌린 메모리. 돌려준 것은 값을 적지 않는다."""
    found = []
    for block in blocks:
        value = value_in(block)
        item = {"name": f"#{block['id']}", "type": "", "value": "?", "at": hex(block["at"])}
        if value is not None:
            item["type"] = str(value.type)
        if block["freed"]:
            item["freed"] = True
        elif value is not None:
            item["value"] = text_of(value)
            links = links_of(frame, value)
            if links:
                item["links"] = links
        found.append(item)
    return found


def target_of(frame, pointer, name=""):
    """포인터가 가리키는 변수를 지금 함수와 부른 함수들, 빌린 메모리에서 찾는다."""
    block = block_of(pointer)
    if block:
        target = {"depth": -1, "name": f"#{block['id']}"}
        value = value_in(block)
        if value is not None and value.type.code == gdb.TYPE_CODE_ARRAY:
            target["index"] = (int(pointer) - block["at"]) // value.type.target().sizeof
        return target
    chain = []
    while frame and frame.is_valid() and frame.function():
        chain.insert(0, frame)
        frame = frame.older()
    who = (len(chain), name)
    # 배열을 훑던 포인터가 끝을 막 지났으면, 우연히 그 자리에 있는 다른 변수로 보지 않는다.
    last = walked.get(who)
    if last and int(pointer) == last["end"]:
        return {"depth": last["depth"], "name": last["name"], "index": last["count"]}
    for depth, where in reversed(list(enumerate(chain))):
        block = where.block()
        while block and not block.is_global and not block.is_static:
            for symbol in block:
                if not symbol.is_variable and not symbol.is_argument:
                    continue
                value = symbol.value(where)
                kind = value.type.strip_typedefs()
                offset = int(pointer) - int(value.address)
                if not 0 <= offset < kind.sizeof:
                    continue
                target = {"depth": depth, "name": symbol.name}
                if kind.code == gdb.TYPE_CODE_ARRAY:
                    size = kind.target().sizeof
                    target["index"] = offset // size
                    end = int(value.address) + kind.sizeof
                    walked[who] = {**target, "end": end, "count": kind.sizeof // size}
                return target
            if block.function:
                break
            block = block.superblock
    return None


def variables(frame, line, before):
    """before는 이 함수에서 방금 실행한 줄이다. 바깥 함수라면 None"""
    found = {}
    # for의 변수는 선언한 줄로 되돌아와도 살아 있다. 아래쪽 줄에서 올라왔으면 되돌아온 것이다.
    returned = before is not None and before > line
    block = frame.block()
    while block and not block.is_global and not block.is_static:
        for symbol in block:
            if not symbol.is_variable and not symbol.is_argument:
                continue
            if symbol.name in found:
                continue  # 안쪽 블록의 같은 이름이 바깥을 가린다
            if not symbol.is_argument and symbol.line >= line:
                if not (returned and symbol.line == line):
                    continue  # 아직 선언한 줄을 지나지 않았다
            if frame == gdb.selected_frame():
                places[symbol.name] = symbol.value(frame).address
            value = symbol.value(frame)
            found[symbol.name] = {
                "name": symbol.name,
                "type": str(symbol.type),
                "value": text_of(value),
                "order": symbol.line,
            }
            if HAS_POINTERS:
                found[symbol.name]["at"] = hex(int(value.address))
            # 배열을 받은 매개변수는 주소가 아니라, 함께 쓰는 바깥 함수의 배열로 적는다.
            # `int* p`로 받았으면 포인터로 그린다.
            takes_array = symbol.is_argument and re.search(rf"\b{symbol.name}\s*\[", code[symbol.line - 1])
            owner = takes_array and symbol.type.code == gdb.TYPE_CODE_PTR and owner_of(frame, value)
            if owner:
                depth, name, array = owner
                found[symbol.name].update(
                    type=f"{value.type.target()} []", value=text_of(array), of={"depth": depth, "name": name}
                )
            elif value.type.strip_typedefs().code == gdb.TYPE_CODE_PTR and int(value):
                target = target_of(frame, value, symbol.name)
                if target:
                    found[symbol.name]["to"] = target
                elif value.type.strip_typedefs().target().strip_typedefs().sizeof == 1:
                    found[symbol.name]["text"] = value.string(errors="replace")
            else:
                links = links_of(frame, value)
                if links:
                    found[symbol.name]["links"] = links
        if block.function:
            break
        block = block.superblock
    ordered = sorted(found.values(), key=lambda v: v["order"])
    for item in ordered:
        del item["order"]
    return ordered


places = {}  # 지금 함수의 변수가 놓인 자리
screen = ""  # 터미널에 보이는 글자
printed = 0  # 그중 프로그램이 출력한 글자 수
typed = 0  # 화면에 옮긴 입력의 바이트 수


def read_screen():
    """프로그램의 출력과 키보드로 친 줄을 터미널에 보이는 순서로 합친다.

    터미널은 친 글자를 그대로 보여 준다. 프로그램이 한 줄에서 앞부분만 읽었더라도
    사람은 엔터까지 친 뒤이므로 그 줄을 통째로 넣는다.
    """
    global screen, printed, typed
    with open(STDOUT, encoding="utf-8", errors="replace") as f:
        out = f.read()
    screen += out[printed:]
    printed = len(out)
    used = int(gdb.parse_and_eval("(long)lseek(0, 0, 1)"))
    if used > typed:
        with open(STDIN, "rb") as f:
            text = f.read()
        end = text.find(b"\n", used - 1) + 1 or len(text)
        screen += text[typed:end].decode("utf-8", "replace")
        typed = end
    return screen


def place():
    """지금 있는 함수의 깊이와 이름"""
    depth, frame = 0, gdb.selected_frame()
    name = frame.name()
    while frame.older():
        depth, frame = depth + 1, frame.older()
    return depth, name


def advance(line):
    """한 줄 실행한다. 값을 돌려주는 함수의 `}`였으면 그 값을 알려 준다."""
    frame = gdb.selected_frame()
    kind = frame.function().type.target().strip_typedefs()
    ends = frame.name() != "main" and code[line - 1].rstrip() == "}"
    if not ends or kind.code == gdb.TYPE_CODE_VOID:
        gdb.execute("step", to_string=True)
        return None
    # 부른 자리로 돌아와야 값을 안다. 부른 줄에 할 일이 남았으면 마저 실행한다.
    called_from = frame.older().find_sal().line
    gdb.execute("finish", to_string=True)
    value = text_of(gdb.history(0))
    if current_line() == called_from:
        gdb.execute("step", to_string=True)
    return value


def learn_all():
    """모든 함수의 변수에서 빌린 메모리의 타입을 알아낸다."""
    frame = gdb.selected_frame()
    while frame and frame.is_valid():
        block = frame.block() if frame.function() else None
        while block and not block.is_global and not block.is_static:
            for symbol in block:
                if symbol.is_variable or symbol.is_argument:
                    learn(symbol.value(frame))
            if block.function:
                break
            block = block.superblock
        frame = frame.older()


def snapshot(before):
    frames = []
    read_blocks()
    if blocks:
        learn_all()
    frame = gdb.selected_frame()
    while frame and frame.is_valid():
        sal = frame.find_sal()
        if sal.symtab and sal.symtab.filename.endswith(os.path.basename(SOURCE)):
            came_from = before if frame == gdb.selected_frame() else None
            frames.insert(0, {"name": frame.name(), "vars": variables(frame, sal.line, came_from)})
        frame = frame.older()
    return frames, read_screen()


def last_values(before, after):
    """앞 단계에는 있었는데 사라진 변수의 마지막 값을 그 자리에서 읽는다.

    for의 i는 조건이 거짓이 되는 순간 사라져서 변수 목록으로는 마지막 값을 알 수 없다.
    최적화하지 않고 컴파일했으므로 그 자리에는 아직 값이 남아 있다.
    """
    if not before or len(before) != len(after) or before[-1]["name"] != after[-1]["name"]:
        return {}
    left = {v["name"] for v in after[-1]["vars"]}
    names = [v["name"] for v in before[-1]["vars"] if v["name"] not in left]
    return {name: text_of(places[name].dereference()) for name in names}


def last_targets(names):
    """사라진 포인터가 마지막으로 가리킨 곳. for의 포인터가 배열의 끝을 지난 것을 보이는 데 쓴다."""
    found = {}
    for name in names:
        value = places[name].dereference()
        if value.type.strip_typedefs().code == gdb.TYPE_CODE_PTR and int(value):
            target = target_of(gdb.selected_frame(), value, name)
            if target:
                found[name] = target
    return found


def current_line():
    """아직 우리 코드 안이면 줄 번호, 아니면 None"""
    try:
        sal = gdb.selected_frame().find_sal()
    except gdb.error:
        return None
    if sal.symtab and sal.symtab.filename.endswith(os.path.basename(SOURCE)):
        return sal.line
    return None


crashed = False


def on_stop(event):
    """강제로 끝나는 순간을 알아챈다."""
    global crashed
    if isinstance(event, gdb.SignalEvent) and event.stop_signal == "SIGSEGV":
        crashed = True


gdb.events.stop.connect(on_stop)
gdb.execute("set pagination off")
gdb.execute("set confirm off")
gdb.execute("set disable-randomization on")
gdb.execute("break main")
gdb.execute(f"run < {STDIN} > {STDOUT}")
# 출력을 모아 두지 않고 바로 내보내게 한다. 그래야 단계마다 출력이 보인다.
gdb.execute("call (int)setvbuf(*(void**)&stdout, 0, 2, 0)", to_string=True)
# 입력도 한 글자씩 읽게 한다. 그래야 어디까지 읽었는지 알 수 있다.
gdb.execute("call (int)setvbuf(*(void**)&stdin, 0, 2, 0)", to_string=True)

# 포인터를 만들거나 주소를 출력하는가. scanf의 &만으로는 켜지 않는다.
NAMES = "|".join(["int", "double", "char", r"struct\s+\w+", *re.findall(r"^}\s*(\w+);", "\n".join(code), re.M)])
HAS_POINTERS = any(re.search(rf"\b({NAMES})\s*\*\s*\w+\s*[=;,()]|%p", text) for text in code)

steps = []
line = current_line()
while line is not None and len(steps) < MAX_STEPS:
    here = place()
    outer = gdb.selected_frame().older()
    called_from = outer.find_sal().line if outer and here[0] else None
    returned = advance(line)
    after = current_line()
    if crashed:
        # 셸이 보여 주는 말까지 터미널에 적는다.
        out = read_screen() + "Segmentation fault\n"
        steps.append({"line": line, "frames": steps[-1]["frames"], "out": out, "crash": True})
        break
    if after is None:
        break  # main이 끝났다. 마지막 닫는 중괄호는 단계로 세지 않는다
    # 이 함수에서 바로 앞에 실행한 줄. 함수에서 돌아왔으면 부른 줄이고, 막 들어왔으면 없다.
    there = place()
    if there[0] < here[0]:
        before = called_from
    else:
        before = line if there == here and returned is None else None
    frames, out = snapshot(before)
    step = {"line": line, "frames": frames, "out": out}
    if blocks:
        step["heap"] = heap(gdb.selected_frame())
    gone = last_values(steps[-1]["frames"] if steps else None, frames)
    if gone:
        step["gone"] = gone
        targets = last_targets(gone)
        if targets:
            step["goneTo"] = targets
    if returned is not None:
        step["returned"] = returned
    steps.append(step)
    line = after

with open(OUTPUT, "w", encoding="utf-8") as f:
    json.dump(
        {"file": os.environ["TRACE_NAME"], "code": "\n".join(code), "steps": steps},
        f,
        ensure_ascii=False,
        indent=1,
    )
    f.write("\n")
try:
    gdb.execute("kill", to_string=True)
except gdb.error:
    pass  # 이미 끝난 프로그램이다
