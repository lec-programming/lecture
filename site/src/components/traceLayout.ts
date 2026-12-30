// 슬라이드에서 CodeTrace가 한 장에 들어가도록 자리를 미리 셈한다. 단위는 모두 CodeTrace 글자
// 크기에 대한 em이다. 끝 상태만 보면 안 된다. 함수 안에 있을 때 변수 칸이 가장 길다.
import type { Step, Trace, Variable } from './loopSteps';

const isRow = (value: unknown) => Array.isArray(value) && !Array.isArray(value[0]);

interface Look {
  /** 아래에 표나 결론이 붙었다 */
  tight: boolean;
  /** 함수가 여럿이라 변수 칸을 촘촘하게 그린다 */
  dense: boolean;
  /** 배열이 길어 이름 아래로 내려간다 */
  longArrays: boolean;
  /** 터미널의 줄 수. 0이면 터미널이 없다 */
  outLines: number;
}

/** 변수 한 줄의 높이 */
function varHeight({ value, of }: Variable, { dense, longArrays }: Look): number {
  const one = dense ? 1.85 : 2.2;
  if (of || !Array.isArray(value)) return one;
  if (!isRow(value)) return value.length * 2 + 1.4;
  return one + 1.1 + (longArrays ? 1.1 : 0);
}

/** 이 단계에서 변수들이 차지하는 높이 */
function varsHeight(step: Step, look: Look): number {
  return step.frames.reduce((sum, frame, depth) => {
    const waiting = depth < step.frames.length - 1;
    const rows = frame.vars.filter((v) => !waiting || (Array.isArray(v.value) && !v.of));
    return (
      sum +
      (step.frames.length > 1 ? 1.6 : 0) +
      (depth > 0 ? 1 : 0) +
      rows.reduce((height, v) => height + varHeight(v, look), 0) +
      (frame.vars.length > rows.length ? 1.7 : 0)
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
