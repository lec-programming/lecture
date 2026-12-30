// 실행 기록에서 루프 표를 만든다. 열 하나가 조건을 한 번 확인한 때다.
// 값은 모두 기록에서 뽑으므로 표를 손으로 적지 않는다.
type Value = string | Value[];
interface Step {
  line: number;
  frames: { name: string; vars: { name: string; value: Value }[] }[];
  gone?: Record<string, Value>;
  out: string;
}
export interface Trace {
  file: string;
  code: string;
  steps: Step[];
}
export interface TableSpec {
  /** 조건이 있는 줄 번호 (while, for, do의 while) */
  line: number;
  /** 조건을 확인할 때의 값을 볼 변수 */
  at: string[];
  /** 한 번 돌고 난 뒤의 값을 볼 변수 */
  after?: string[];
  /** 한 번 도는 동안 출력한 것도 보인다 */
  out?: boolean;
}
/** from: 이 칸이 채워지는 단계 */
export interface Cell {
  text: string;
  from: number;
}
export interface Row {
  label: string;
  code: boolean;
  note?: string;
  kind: 'value' | 'condition';
  cells: Cell[];
}

export function loopTable({ code, steps }: Trace, spec: TableSpec): { checks: number[]; rows: Row[] } {
  const lines = code.split('\n');
  const head = lines[spec.line - 1] ?? '';
  const isDo = /}\s*while/.test(head);
  const inside = head.match(/(?:while|for)\s*\((.*)\)\s*[{;]/)?.[1];
  if (!inside) throw new Error(`loopTable: ${spec.line}번째 줄에 루프의 조건이 없습니다: ${head}`);
  const condition = /for\s*\(/.test(head) ? inside.split(';')[1].trim() : inside;

  /* 루프의 첫 줄과 끝 줄. do는 위로, 나머지는 아래로 중괄호의 짝을 찾는다. */
  let first = spec.line + 1;
  let last = spec.line;
  const depth = (text: string) => (text.match(/{/g)?.length ?? 0) - (text.match(/}/g)?.length ?? 0);
  if (isDo) {
    first = lines.slice(0, spec.line).findLastIndex((text) => /\bdo\s*{/.test(text)) + 1;
    last = spec.line - 1;
  } else {
    for (let open = depth(head); open > 0; last++) open += depth(lines[last]);
  }
  const inBody = (step?: Step) => !!step && step.line >= first && step.line <= last;

  const read = (i: number, name: string) => {
    const vars = steps[i].frames.at(-1)?.vars ?? [];
    const value = vars.find((v) => v.name === name)?.value ?? steps[i].gone?.[name];
    return value === undefined ? '' : String(value);
  };
  const checks = steps.flatMap((step, i) => (step.line === spec.line ? [i] : []));
  const again = checks.map((i) => inBody(steps[i + 1]));
  /* 이번에 돈 마지막 단계. 돌지 않았으면 -1 */
  const ends = checks.map((i, n) => {
    if (!again[n]) return -1;
    let end = i;
    while (inBody(steps[end + 1])) end++;
    return end;
  });

  const rows: Row[] = [
    ...spec.at.map((name): Row => ({
      label: name,
      code: true,
      kind: 'value',
      cells: checks.map((i) => ({ text: read(i, name), from: i })),
    })),
    {
      label: condition,
      code: true,
      kind: 'condition',
      cells: checks.map((i, n) => ({ text: again[n] ? '참' : '거짓', from: i })),
    },
    ...(spec.after ?? []).map((name): Row => ({
      label: name,
      code: true,
      note: '돌고 나서',
      kind: 'value',
      cells: ends.map((end) => ({ text: end < 0 ? '' : read(end, name), from: end })),
    })),
  ];
  if (spec.out) {
    rows.push({
      label: '출력',
      code: false,
      kind: 'value',
      cells: checks.map((i, n) => {
        let from = i;
        for (let k = i + 1; k <= ends[n]; k++) if (steps[k].out !== steps[k - 1].out) from = k;
        return { text: steps[from].out.slice(steps[i].out.length).trim(), from };
      }),
    });
  }
  return { checks, rows };
}
