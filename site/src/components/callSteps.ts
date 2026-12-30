// 함수를 부르고 돌아오는 과정을 나눈다. 기록에서는 함수의 `}` 한 단계에 돌아오기, 대입, 출력이
// 모두 들어 있다. 그것을 다음 순서로 바꾼다.
//
//   average(3, 5)      호출            부른 부분만 짚는다
//   (함수 안)
//   return result;     돌려줄 값: 4    기록의 returned
//   average(3, 5)      받은 값: 4      부른 자리로 돌아왔다
//   double a = …;                      그 줄의 나머지(대입, 출력)를 마친다
//
// 돌려주는 값이 없는 함수는 부른 줄로 돌아온 것만 보인다.
import { lastLine, splitLoops, type Part, type Step, type Trace, type Value } from './loopSteps';

interface Call {
  line: number;
  part: Part;
  /** 이 줄에서 몇 번째로 부른 것인가 */
  nth: number;
}

/** 줄에서 name을 부른 부분들. 안쪽 괄호부터 계산하므로 닫는 괄호의 순서로 늘어놓는다. */
function callsIn(text: string, name: string): Part[] {
  const bare = text.replace(/"(?:\\.|[^"\\])*"/g, (s) => '"' + ' '.repeat(s.length - 2) + '"');
  return [...bare.matchAll(new RegExp(`\\b${name}\\(`, 'g'))]
    .map((m): Part => {
      let end = m.index + m[0].length;
      for (let open = 1; open > 0 && end < bare.length; end++) open += { '(': 1, ')': -1 }[bare[end]] ?? 0;
      return [m.index, end];
    })
    .sort((a, b) => a[1] - b[1]);
}

const whole = (text: string): Part => [text.length - text.trimStart().length, text.trimEnd().length];
/** 구조체는 {"dragon", 90}처럼, 주소는 끝 네 자리만 적는다. */
const shown = (value: Value): string =>
  typeof value === 'string'
    ? value.replace(/^0x\w*(?=\w{4}$)/, '…')
    : `{${Object.values(value).map(shown).join(', ')}}`;
const same = (a: Step['frames'], b: Step['frames']) => JSON.stringify(a) === JSON.stringify(b);

export function splitCalls(trace: Trace): Trace {
  if (!trace.steps.some((step) => step.frames.length > 1)) return trace;
  const lines = trace.code.split('\n');
  const main = lines.findIndex((text) => /^int main\(/.test(text)) + 1;

  /* 함수마다 닫는 중괄호의 줄 */
  const ends = new Map<string, number>();
  lines.forEach((text, i) => {
    const name = text.match(/^\w[\w\s*]*?(\w+)\(.*\)\s*{/)?.[1];
    if (name) ends.set(name, lastLine(lines, i + 1));
  });

  const stack: Call[] = [];
  const result: Step[] = [];
  const enter = (line: number, step: Step, nth: number) => {
    const name = step.frames.at(-1)!.name;
    const part = callsIn(lines[line - 1], name)[nth];
    if (!part) throw new Error(`splitCalls: ${trace.file} ${line}번째 줄에서 ${name}을(를) 부르는 곳을 찾지 못했습니다`);
    stack.push({ line, part, nth });
    return { line, frames: step.frames, heap: step.heap, out: step.out, part, call: 'enter' as const, note: '호출' };
  };

  trace.steps.forEach((step, i) => {
    const before = trace.steps[i - 1]?.frames ?? [{ name: 'main', vars: [] }];
    const here = before.at(-1)!.name;
    const leaves = before.length > 1 && step.line === ends.get(here) && step.line !== main;
    if (!leaves) {
      result.push(step.frames.length > before.length ? enter(step.line, step, 0) : step);
      return;
    }

    const call = stack.pop()!;
    const outer = before.slice(0, -1);
    const last = result.at(-1)!;
    if (step.returned === undefined) {
      result.push({ ...step, line: call.line, part: call.part, call: 'leave', note: '돌아옴' });
      return;
    }
    const returned = shown(step.returned);
    last.note = `돌려줄 값: ${returned}`;
    last.part ??= whole(lines[last.line - 1]);
    result.push({
      line: call.line,
      frames: outer,
      heap: step.heap,
      out: last.out,
      part: call.part,
      call: 'leave',
      note: `받은 값: ${returned}`,
    });
    if (step.frames.length === before.length) {
      /* 같은 줄에서 또 부른다. 이름이 같으면 다음 것, 다르면 첫 번째 것이다. */
      const again = step.frames.at(-1)!.name === here;
      result.push(enter(call.line, step, again ? call.nth + 1 : 0));
      return;
    }
    /* 부른 줄에 할 일이 남지 않았으면(if의 조건 등) 단계를 더하지 않는다. */
    if (!same(outer, step.frames) || step.out !== last.out) {
      result.push({ line: call.line, frames: step.frames, heap: step.heap, out: step.out, gone: step.gone });
    }
  });
  return { ...trace, steps: result };
}

/** 기록을 화면에 보일 단계로 나눈다. CodeTrace와 loopTable이 같은 단계를 쓴다. */
export const splitSteps = (trace: Trace): Trace => splitLoops(splitCalls(trace));
