// 슬라이드에서 CodeTrace가 한 장에 들어가도록 자리를 미리 셈한다. 단위는 모두 CodeTrace 글자
// 크기에 대한 em이다. 끝 상태만 보면 안 된다. 함수 안에 있을 때 변수 칸이 가장 길다.
import type { Fields, Step, Trace, Value, Variable } from './loopSteps';

const isFields = (value: Value | undefined): value is Fields => typeof value === 'object' && !Array.isArray(value);
/** 구조체나 구조체 배열인가 */
export const hasFields = (value: Value) => isFields(value) || (Array.isArray(value) && isFields(value[0]));
const isRow = (value: Value) => Array.isArray(value) && typeof value[0] !== 'object';

/** 기다리는 함수의 변수 가운데 한 줄에 모아 적을 것에 표를 한다. 배열은 함께 쓰는 함수가 바꿀 수
    있고, 포인터가 가리키는 변수는 화살표가 닿아야 하므로 따로 그린다. */
export function markRest(step: Step, few = 4): Step['frames'] {
  const targets = step.frames.flatMap((frame) =>
    frame.vars.flatMap((v) => [v.to, ...Object.values(v.links ?? {})].flatMap((to) => (to ? [`${to.depth}:${to.name}`] : []))),
  );
  return step.frames.map((frame, depth) => {
    if (depth === step.frames.length - 1) return frame;
    /* 변수가 몇 개 안 되면 모두 따로 그려, 부른 함수의 변수와 견주어 보기 쉽게 한다. */
    const all = frame.vars.length <= few;
    const rest = (v: Variable) => !!v.of || (typeof v.value !== 'object' && !all && !targets.includes(`${depth}:${v.name}`));
    return { ...frame, vars: frame.vars.map((v) => ({ ...v, rest: rest(v) })) };
  });
}

interface Look {
  /** 슬라이드가 아니라 교안이다. 줄 사이가 조금 더 넓다 */
  article: boolean;
  /** 아래에 표나 결론이 붙었다 */
  tight: boolean;
  /** 함수가 여럿이라 변수 칸을 촘촘하게 그린다 */
  dense: boolean;
  /** 배열이 길어 이름 아래로 내려간다 */
  longArrays: boolean;
  /** 배열의 한 칸을 함께 가리키는 포인터가 가장 많을 때의 수. 칸 아래에 이름을 적는 줄 수다 */
  tips: number;
  /** 배열이 이름 아래로 내려간다 */
  wide: boolean;
  /** 서로 이어진 구조체(연결 리스트)라 하나를 한 줄로 그린다 */
  nodes: boolean;
  /** 터미널의 줄 수. 0이면 터미널이 없다 */
  outLines: number;
}

/** 변수 한 줄의 높이 */
function varHeight({ type, value, of, at, text }: Variable, { article, dense, longArrays, tips, wide, nodes }: Look): number {
  const one = article ? 2.45 : dense ? (at ? 2.1 : 1.85) : 2.2;
  /* 문자열을 가리키면 종류를 이름 아래에, 자릿수가 많은 값은 다음 줄에 적는다. */
  if (at && !of && text !== undefined) return one + 0.7;
  if (at && !of && typeof value === 'string' && !/^0x/.test(value) && value.length > 12) return one + 1.9;
  /* 구조체를 가리키는 포인터도 칸이 좁으면 종류를 이름 아래에 적는다. */
  if (at && !of && !nodes && /^(?:struct |[A-Z]).*\*$/.test(type)) return one + 0.5;
  if (of || typeof value !== 'object') return one;
  if (nodes && isFields(value)) return one;
  /* 이름 아래에 멤버를 한 줄로 놓는다. 구조체 속의 구조체는 이름이 한 줄 더 있다. */
  if (isFields(value)) return one + 2.4 + (at ? 1 : 0) + (Object.values(value).some(isFields) ? 0.7 : 0);
  if (isFields(value[0])) return one + 1.75 * value.length + 0.7;
  if (!isRow(value)) return value.length * 2 + 1.4;
  /* 포인터를 쓰는 프로그램이면 칸 위에 주소를 적는다. */
  return one + 1.1 + (at ? 1 : 0) + (longArrays || wide ? 1.1 : 0) + (wide ? 0.4 : 0) + tips * 0.95;
}

/** 이어진 구조체들은 마지막 것 아래에만 멤버의 이름을 적는다. 그 줄이 몇 번 나오는지 */
const captions = (rows: Variable[], { nodes }: Look) =>
  nodes ? rows.filter((v, i) => isFields(v.value) && !(rows[i + 1] && isFields(rows[i + 1].value))).length : 0;

/** 이 단계에서 변수들이 차지하는 높이 */
function varsHeight(step: Step, look: Look): number {
  const heap = step.heap ? 2.75 + step.heap.reduce((height, v) => height + (v.freed && !v.type ? 0 : varHeight(v, look)), 0) + captions(step.heap, look) : 0;
  return heap + step.frames.reduce((sum, frame, depth) => {
    const rows = frame.vars.filter((v) => !v.rest);
    return (
      sum +
      /* 함수마다 머리와 여백이 있는 상자 하나 */
      (step.frames.length > 1 ? 2.25 : 0) +
      (depth > 0 ? 0.5 : 0) +
      rows.reduce((height, v) => height + varHeight(v, look), 0) +
      captions(rows, look) +
      /* 변수가 없으면 '없음'이라고 적는 줄 */
      (step.frames.length > 1 && !frame.vars.length ? 1.6 : 0) +
      (frame.vars.length > rows.length ? 1.9 : 0)
    );
  }, 0);
}

/** 모든 단계 가운데 변수 칸과 터미널이 가장 길 때의 높이 */
export function stateHeight(steps: Step[], look: Look): number {
  const { tight, outLines } = look;
  const head = tight ? 1.5 : 1.8;
  const vars = Math.max(tight ? 2 : 3, ...steps.map((step) => varsHeight(step, look)));
  const out = outLines ? (tight ? 0.5 : 1) + head + outLines * (tight ? 1.21 : 1.3) + (tight ? 0.7 : 1.1) : 0;
  return (tight ? 1.2 : 1.8) + head + vars + out;
}

/** 줄의 너비(글자 수). 한글은 등폭 글꼴에서도 더 넓다. */
const width = (text: string) => [...text].reduce((sum, c) => sum + (c > '\u1100' ? 1.7 : 1), 0);

/** 줄 번호 from부터 to까지에서 가장 긴 줄. 줄 끝에 붙는 말까지 센다. */
export function widest(trace: Trace, steps: Step[], from: number, to: number): number {
  const lines = trace.code.split('\n');
  const notes = steps.filter((s) => s.note && s.line >= from && s.line <= to);
  return Math.max(
    ...lines.slice(from - 1, to).map(width),
    ...notes.map((s) => width(lines[s.line - 1]) + 3 + width(s.note!) * 0.9),
  );
}

/** 함수들이 main보다 위에 있으면 main이 시작하는 줄. 아니면 0 */
export function mainStart(trace: Trace): number {
  const lines = trace.code.trimEnd().split('\n');
  const at = lines.findIndex((text) => /^int main\(/.test(text));
  return at > 0 && lines.slice(0, at).some((text) => text.startsWith('}')) ? at + 1 : 0;
}

/** 배열의 한 칸을 함께 가리키는 포인터가 가장 많을 때의 수 */
export function mostTips(steps: Step[]): number {
  return Math.max(
    0,
    ...steps.map((step) => {
      const count = new Map<string, number>();
      for (const { to } of step.frames.flatMap((frame) => frame.vars)) {
        if (to?.index === undefined) continue;
        const owner = (to.depth < 0 ? step.heap : step.frames[to.depth].vars)?.find((v) => v.name === to.name);
        if (!owner || hasFields(owner.value)) continue;
        const key = `${to.depth}:${to.name}:${to.index}`;
        count.set(key, (count.get(key) ?? 0) + 1);
      }
      return Math.max(0, ...count.values());
    }),
  );
}
