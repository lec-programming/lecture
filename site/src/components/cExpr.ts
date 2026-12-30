// C의 짧은 식을 실행 기록의 변수로 계산한다. 배열의 어느 칸을 쓰는지 알아내고
// (`count[rolls[i]]`), 표에 식을 넣는 데(`scores[i]`) 쓴다.
// 변수, 정수, 글자, 괄호, 배열의 칸과 + - * / % 만 안다. 모르는 식이면 undefined다.
import type { Step, Trace, Value } from './loopSteps';

export type Names = Record<string, Value>;

/** 그 단계에서 볼 수 있는 이름. #define으로 만든 상수도 넣는다. */
export function namesAt(trace: Trace, step: Step): Names {
  const names: Names = {};
  for (const m of trace.code.matchAll(/^#define\s+(\w+)\s+(-?\d+)\s*$/gm)) names[m[1]] = m[2];
  for (const v of step.frames.at(-1)?.vars ?? []) names[v.name] = v.value;
  return names;
}

export function evaluate(text: string, names: Names): Value | undefined {
  const tokens = text.match(/[A-Za-z_]\w*|\d+|'[^']'|\S/g) ?? [];
  let at = 0;
  const number = (value: Value | undefined): number => {
    if (typeof value !== 'string') return NaN;
    return /^'.'$/.test(value) ? value.charCodeAt(1) : Number(value);
  };

  function factor(): Value | undefined {
    const token = tokens[at++];
    if (token === undefined) return undefined;
    if (token === '(') {
      const inner = sum();
      return tokens[at++] === ')' ? inner : undefined;
    }
    if (/^\d|^'/.test(token)) return token;
    let value: Value | undefined = names[token];
    while (tokens[at] === '[') {
      at++;
      const index = number(sum());
      if (tokens[at++] !== ']') return undefined;
      value = Array.isArray(value) ? value[index] : undefined;
    }
    return value;
  }
  function chain(next: () => Value | undefined, signs: string[]): Value | undefined {
    let left = next();
    while (signs.includes(tokens[at])) {
      const sign = tokens[at++];
      const a = number(left);
      const b = number(next());
      const result = { '+': a + b, '-': a - b, '*': a * b, '/': Math.trunc(a / b), '%': a % b }[sign]!;
      left = Number.isFinite(result) ? String(result) : undefined;
    }
    return left;
  }
  const product = () => chain(factor, ['*', '/', '%']);
  const sum = (): Value | undefined => chain(product, ['+', '-']);

  const value = sum();
  return at === tokens.length ? value : undefined;
}

/** 방금 실행한 코드가 쓴 배열의 칸. { '0:scores': [[2]], '0:grid': [[1, 0]] }
    앞의 수는 그 배열이 있는 함수의 깊이다(main은 0). 매개변수로 받은 배열이면 원래 배열을 가리킨다. */
export function usedCells(trace: Trace, step: Step): Record<string, number[][]> | undefined {
  const line = trace.code.split('\n')[step.line - 1] ?? '';
  let code = step.part ? line.slice(...step.part) : line;
  if (/\bsizeof\b/.test(code)) return undefined;
  /* 글자 안의 대괄호와 주석, 배열을 만드는 `int scores[5]`는 칸을 쓰는 것이 아니다. */
  code = code
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/\/\/.*$/, '')
    .replace(/^(\s*(?:int|char|float|double|long long)\s+)\w+(?:\[[^\]]*\])+/, '$1');

  const names = namesAt(trace, step);
  const cells: Record<string, number[][]> = {};
  for (const m of code.matchAll(/([A-Za-z_]\w*)\[/g)) {
    if (!Array.isArray(names[m[1]])) continue;
    const path: number[] = [];
    let i = m.index + m[1].length;
    while (code[i] === '[') {
      let open = 1;
      let end = i + 1;
      for (; open > 0 && end < code.length; end++) open += { '[': 1, ']': -1 }[code[end]] ?? 0;
      path.push(Number(evaluate(code.slice(i + 1, end - 1), names)));
      i = end;
    }
    if (path.every(Number.isInteger)) (cells[m[1]] ??= []).push(path);
  }
  const depth = step.frames.length - 1;
  const owned = Object.entries(cells).map(([name, paths]) => {
    const of = step.frames.at(-1)!.vars.find((v) => v.name === name)?.of;
    return [of ? `${of.depth}:${of.name}` : `${depth}:${name}`, paths];
  });
  return owned.length ? Object.fromEntries(owned) : undefined;
}

/** 방금 실행한 코드가 `*p`로 따라간 포인터들. `int* p`와 곱셈의 별표는 세지 않는다. */
export function followed(trace: Trace, step: Step): string[] | undefined {
  if (step.call) return undefined;
  const line = trace.code.split('\n')[step.line - 1] ?? '';
  const code = (step.part ? line.slice(...step.part) : line).replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/\/\/.*$/, '');
  const pointers = new Set(step.frames.at(-1)!.vars.filter((v) => v.to).map((v) => v.name));
  const names = [...code.matchAll(/(return\s*|[^\w\s)\]]\s*|^\s*)\*(\w+)/g)].map((m) => m[2]).filter((name) => pointers.has(name));
  return names.length ? [...new Set(names)] : undefined;
}
