// 루프의 머리에서 줄 전체가 아니라 지금 실행한 부분을 짚게 한다.
//
// while과 do while은 조건만 짚는다. 단계의 수는 그대로다.
// for는 '시작', '조건', '다음으로' 세 부분으로 나눈다. 디버거는 줄 단위로 멈춰서 `i++`와 `i <= 5`를 한 단계로 기록한다. 그 단계를 실제로
// 실행되는 순서대로 둘로 펼친다. 값은 새로 만들지 않고 모두 기록에서 가져온다.
//   처음 온 줄      시작 → 조건
//   되돌아온 줄     다음으로 → 조건
/** 구조체의 값은 멤버의 이름마다 적는다 */
export interface Fields {
  [member: string]: Value;
}
export type Value = string | Value[] | Fields;
/** 포인터가 가리키는 곳. 깊이가 -1이면 빌린 메모리(malloc)다 */
export interface Target {
  depth: number;
  name: string;
  index?: number;
}
/** 배열의 칸 번호나 구조체의 멤버를 차례로 적은 것. `party[1].hp`면 [1, 'hp'] */
export type Path = (number | string)[];
export interface Variable {
  name: string;
  type: string;
  value: Value;
  /** 배열을 받은 매개변수면, 함께 쓰는 바깥 함수의 배열 */
  of?: { depth: number; name: string };
  /** 포인터를 쓰는 프로그램에서, 변수가 놓인 주소 */
  at?: string;
  /** 포인터가 가리키는 변수 */
  to?: Target;
  /** 구조체나 배열 속의 포인터가 가리키는 변수. { next: …, '1.next': … } */
  links?: Record<string, Target>;
  /** 돌려준(free) 메모리 */
  freed?: boolean;
  /** 기다리는 함수의 변수라 한 줄에 모아 적는다. traceLayout.ts가 붙인다 */
  rest?: boolean;
  /** 문자열 상수를 가리키는 포인터면 그 글자들 */
  text?: string;
}
export interface Step {
  /** 함수가 돌려준 값. 그 함수의 `}` 단계에만 있다 */
  returned?: Value;
  /** 함수를 부른 단계인가, 돌아온 단계인가. callSteps.ts가 붙인다 */
  call?: 'enter' | 'leave';
  line: number;
  frames: { name: string; vars: Variable[] }[];
  /** 빌린 메모리 */
  heap?: Variable[];
  /** 방금 사라진 변수의 마지막 값 */
  gone?: Record<string, Value>;
  /** 방금 사라진 포인터가 마지막으로 가리킨 곳 */
  goneTo?: Record<string, Target>;
  out: string;
  /** 줄 전체가 아니라 이 부분만 실행했다. 줄 안의 글자 위치 [처음, 끝) */
  part?: Part;
  kind?: 'start' | 'condition' | 'next';
  /** 줄 끝에 붙이는 말 */
  note?: string;
  /** 한 줄을 계산하는 과정에서 몇 번째인가. CodeTrace의 work가 붙인다 */
  work?: number;
  /** 이 줄에서 강제로 끝났다 */
  crash?: boolean;
  /** `*p`로 따라간 포인터의 이름. cExpr.ts의 followed가 찾는다 */
  follows?: string[];
  /** 방금 쓴 배열의 칸. cExpr.ts의 usedCells가 찾는다 */
  cells?: Record<string, Path[]>;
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

export type Part = [number, number];
interface Head {
  condition: Part;
  /** 되풀이하는 줄들 [첫 줄, 끝 줄]. 머리는 넣지 않는다 */
  body: [number, number];
  /** for에만 있다. made는 시작에서 만든 변수 */
  counter?: { start: Part; next: Part; made?: string };
}

/** `} while (…);`과 짝이 되는 `do {`의 줄 */
export function doLine(lines: string[], end: number): number {
  let open = 0;
  for (let i = end - 1; i >= 0; i--) {
    open += (lines[i].match(/}/g)?.length ?? 0) - (lines[i].match(/{/g)?.length ?? 0);
    if (open <= 0) return i + 1;
  }
  throw new Error(`doLine: ${end}번째 줄과 짝이 되는 do를 찾지 못했습니다`);
}

function findHeads(lines: string[]): Map<number, Head> {
  const heads = new Map<number, Head>();
  lines.forEach((text, i) => {
    const range = (from: number, piece: string): Part => {
      const left = from + piece.length - piece.trimStart().length;
      return [left, left + piece.trim().length];
    };
    const until = text.match(/^(\s*}\s*while\s*\()(.*)\)\s*;/);
    if (until) {
      heads.set(i + 1, { condition: range(until[1].length, until[2]), body: [doLine(lines, i + 1), i] });
      return;
    }
    const again = text.match(/^(\s*while\s*\()(.*)\)\s*{/);
    if (again) {
      heads.set(i + 1, { condition: range(again[1].length, again[2]), body: [i + 2, lastLine(lines, i + 1)] });
      return;
    }
    const m = text.match(/^(\s*for\s*\()([^;]*);([^;]*);(.*)\)\s*{/);
    if (!m) return;
    const a = m[1].length;
    const b = a + m[2].length + 1;
    const c = b + m[3].length + 1;
    heads.set(i + 1, {
      condition: range(b, m[3]),
      body: [i + 2, lastLine(lines, i + 1)],
      counter: {
        start: range(a, m[2]),
        next: range(c, m[4]),
        made: m[2].match(/^\s*(?:struct\s+)?\w+(?:\s+|\s*\*\s*)(\w+)\s*=/)?.[1],
      },
    });
  });
  return heads;
}

export function splitLoops(trace: Trace): Trace {
  const heads = findHeads(trace.code.split('\n'));
  if (!heads.size) return trace;

  const steps = trace.steps.flatMap((step, i): Step[] => {
    const head = heads.get(step.line);
    if (!head) return [step];
    const inBody = (other?: Step) =>
      !!other && other.frames.length >= step.frames.length && other.line >= head.body[0] && other.line <= head.body[1];
    const condition = {
      part: head.condition,
      kind: 'condition' as const,
      note: inBody(trace.steps[i + 1]) ? '조건: 참' : '조건: 거짓',
    };
    if (!head.counter) return [{ ...step, ...condition }];

    const { start, next, made } = head.counter;
    const prev = trace.steps[i - 1];

    /* 조건이 거짓이면 기록에서는 i가 이미 사라졌다. 조건을 확인할 때까지는 있었으므로
       마지막 값으로 되살리고, 다음 단계에서 사라지게 한다. */
    let frames = step.frames;
    const last = made === undefined ? undefined : step.gone?.[made];
    if (last !== undefined) {
      const lost = prev.frames.at(-1)!.vars.find((v) => v.name === made)!;
      const inner = step.frames.at(-1)!;
      frames = [...step.frames.slice(0, -1), { ...inner, vars: [...inner.vars, { ...lost, value: last, to: step.goneTo?.[made!] }] }];
    } else if (made && !frames.at(-1)?.vars.some((v) => v.name === made)) {
      throw new Error(`splitLoops: ${trace.file} ${step.line}번째 줄에서 ${made}의 값을 알 수 없습니다`);
    }
    const base = { line: step.line, frames, heap: step.heap, out: step.out };
    return [
      inBody(prev)
        ? { ...base, part: next, kind: 'next', note: '다음으로' }
        : { ...base, part: start, kind: 'start', note: '시작' },
      { ...base, ...condition },
    ];
  });
  return { ...trace, steps };
}
