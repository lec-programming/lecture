// for가 있는 줄을 '시작', '조건', '다음으로' 세 부분으로 나눈다.
// 디버거는 줄 단위로 멈춰서 `i++`와 `i <= 5`를 한 단계로 기록한다. 그 단계를 실제로
// 실행되는 순서대로 둘로 펼친다. 값은 새로 만들지 않고 모두 기록에서 가져온다.
//   처음 온 줄      시작 → 조건
//   되돌아온 줄     다음으로 → 조건
export type Value = string | Value[];
export interface Variable {
  name: string;
  type: string;
  value: Value;
}
export interface Step {
  line: number;
  frames: { name: string; vars: Variable[] }[];
  /** 방금 사라진 변수의 마지막 값 */
  gone?: Record<string, Value>;
  out: string;
  /** 줄 전체가 아니라 이 부분만 실행했다. 줄 안의 글자 위치 [처음, 끝) */
  part?: [number, number];
  kind?: 'start' | 'condition' | 'next';
  /** 줄 끝에 붙이는 말 */
  note?: string;
}
export interface Trace {
  file: string;
  code: string;
  steps: Step[];
}

/** 루프가 차지하는 마지막 줄 (중괄호가 닫히는 줄) */
export function lastLine(lines: string[], first: number): number {
  const depth = (text: string) => (text.match(/{/g)?.length ?? 0) - (text.match(/}/g)?.length ?? 0);
  let last = first;
  for (let open = depth(lines[first - 1]); open > 0; last++) open += depth(lines[last]);
  return last;
}

interface Head {
  start: [number, number];
  condition: [number, number];
  next: [number, number];
  /** 시작에서 만든 변수 */
  made?: string;
  last: number;
}

function findHeads(lines: string[]): Map<number, Head> {
  const heads = new Map<number, Head>();
  lines.forEach((text, i) => {
    const m = text.match(/^(\s*for\s*\()([^;]*);([^;]*);(.*)\)\s*{\s*$/);
    if (!m) return;
    const range = (from: number, piece: string): [number, number] => {
      const left = from + piece.length - piece.trimStart().length;
      return [left, left + piece.trim().length];
    };
    const a = m[1].length;
    const b = a + m[2].length + 1;
    const c = b + m[3].length + 1;
    heads.set(i + 1, {
      start: range(a, m[2]),
      condition: range(b, m[3]),
      next: range(c, m[4]),
      made: m[2].match(/^\s*\w+\s+(\w+)\s*=/)?.[1],
      last: lastLine(lines, i + 1),
    });
  });
  return heads;
}

export function splitFor(trace: Trace): Trace {
  const heads = findHeads(trace.code.split('\n'));
  if (!heads.size) return trace;

  const steps = trace.steps.flatMap((step, i): Step[] => {
    const head = heads.get(step.line);
    if (!head) return [step];
    const inBody = (other?: Step) => !!other && other.line > step.line && other.line <= head.last;
    const prev = trace.steps[i - 1];
    const returned = inBody(prev);
    const isTrue = inBody(trace.steps[i + 1]);

    /* 조건이 거짓이면 기록에서는 i가 이미 사라졌다. 조건을 확인할 때까지는 있었으므로
       마지막 값으로 되살리고, 다음 단계에서 사라지게 한다. */
    let frames = step.frames;
    const last = head.made === undefined ? undefined : step.gone?.[head.made];
    if (last !== undefined) {
      const lost = prev.frames.at(-1)!.vars.find((v) => v.name === head.made)!;
      const inner = step.frames.at(-1)!;
      frames = [...step.frames.slice(0, -1), { ...inner, vars: [...inner.vars, { ...lost, value: last }] }];
    } else if (head.made && !frames.at(-1)?.vars.some((v) => v.name === head.made)) {
      throw new Error(`splitFor: ${trace.file} ${step.line}번째 줄에서 ${head.made}의 값을 알 수 없습니다`);
    }
    const base = { line: step.line, frames, out: step.out };
    return [
      returned
        ? { ...base, part: head.next, kind: 'next', note: '다음으로' }
        : { ...base, part: head.start, kind: 'start', note: '시작' },
      { ...base, part: head.condition, kind: 'condition', note: isTrue ? '조건: 참' : '조건: 거짓' },
    ];
  });
  return { ...trace, steps };
}
