"""gdb 안에서 도는 스크립트. C 프로그램을 한 줄씩 실행하며 변수와 출력을 기록한다.

직접 부르지 않고 scripts/trace.sh로 쓴다. 결과는 CodeTrace 컴포넌트가 읽는 JSON이다.

한 단계는 "방금 실행한 줄"과 "그 뒤의 상태"다.
  line    방금 실행한 줄 번호
  frames  함수마다의 변수 (바깥 함수부터). 아직 선언하지 않은 변수는 넣지 않는다
  gone    방금 사라진 변수의 마지막 값. 루프를 끝낸 for의 i가 얼마였는지 알려 준다
  out     지금까지 터미널에 보이는 글자. 키보드로 친 줄도 읽힌 순간에 끼워 넣는다
"""

import json
import os

import gdb

SOURCE = os.environ["TRACE_SOURCE"]
OUTPUT = os.environ["TRACE_OUTPUT"]
STDIN = os.environ.get("TRACE_STDIN", "/dev/null")
MAX_STEPS = int(os.environ.get("TRACE_MAX_STEPS", "300"))
STDOUT = "/tmp/trace.stdout"


def text_of(value):
    """값을 C 코드에 적는 모양으로 바꾼다."""
    kind = value.type.strip_typedefs()
    if kind.code == gdb.TYPE_CODE_ARRAY:
        if kind.target().strip_typedefs().sizeof == 1:
            return '"' + value.string(errors="replace").split("\0")[0] + '"'
        low, high = kind.range()
        return [text_of(value[i]) for i in range(low, high + 1)]
    if kind.code == gdb.TYPE_CODE_FLT:
        # float은 유효 숫자 6자리, double은 15자리까지만 믿을 수 있다.
        return "%.*g" % (6 if kind.sizeof == 4 else 15, float(value))
    if kind.code == gdb.TYPE_CODE_INT and kind.sizeof == 1:
        code = int(value) & 0xFF
        if code == 10:
            return r"'\n'"
        return repr(chr(code)) if 32 <= code < 127 else str(int(value))
    if kind.code == gdb.TYPE_CODE_PTR:
        return hex(int(value))
    return str(value)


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
            found[symbol.name] = {
                "name": symbol.name,
                "type": str(symbol.type),
                "value": text_of(symbol.value(frame)),
                "order": symbol.line,
            }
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


def snapshot(before):
    frames = []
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


def current_line():
    """아직 우리 코드 안이면 줄 번호, 아니면 None"""
    try:
        sal = gdb.selected_frame().find_sal()
    except gdb.error:
        return None
    if sal.symtab and sal.symtab.filename.endswith(os.path.basename(SOURCE)):
        return sal.line
    return None


gdb.execute("set pagination off")
gdb.execute("set confirm off")
gdb.execute("set disable-randomization on")
gdb.execute("break main")
gdb.execute(f"run < {STDIN} > {STDOUT}")
# 출력을 모아 두지 않고 바로 내보내게 한다. 그래야 단계마다 출력이 보인다.
gdb.execute("call (int)setvbuf(*(void**)&stdout, 0, 2, 0)", to_string=True)
# 입력도 한 글자씩 읽게 한다. 그래야 어디까지 읽었는지 알 수 있다.
gdb.execute("call (int)setvbuf(*(void**)&stdin, 0, 2, 0)", to_string=True)

steps = []
line = current_line()
while line is not None and len(steps) < MAX_STEPS:
    gdb.execute("step", to_string=True)
    after = current_line()
    if after is None:
        break  # main이 끝났다. 마지막 닫는 중괄호는 단계로 세지 않는다
    frames, out = snapshot(line)
    step = {"line": line, "frames": frames, "out": out}
    gone = last_values(steps[-1]["frames"] if steps else None, frames)
    if gone:
        step["gone"] = gone
    steps.append(step)
    line = after

with open(SOURCE, encoding="utf-8") as f:
    code = f.read()

with open(OUTPUT, "w", encoding="utf-8") as f:
    json.dump(
        {"file": os.environ["TRACE_NAME"], "code": code, "steps": steps},
        f,
        ensure_ascii=False,
        indent=1,
    )
    f.write("\n")
try:
    gdb.execute("kill", to_string=True)
except gdb.error:
    pass  # 이미 끝난 프로그램이다
