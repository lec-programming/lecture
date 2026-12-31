// C의 짧은 식을 실행 기록의 변수로 계산한다. 배열의 어느 칸, 구조체의 어느 멤버를 쓰는지 알아내고
// (`count[rolls[i]]`, `p->hp`), 표에 식을 넣는 데(`scores[i]`) 쓴다.
// 변수, 정수, 글자, 괄호, 배열의 칸, 멤버, 포인터 따라가기와 + - * / % 만 안다. 모르는 식이면
// undefined다.
import type { Path, Step, Target, Trace, Value, Variable } from './loopSteps';

/** 값이 놓인 자리. 어느 변수의 어느 칸인지 알아야 테두리를 두르고 포인터를 따라갈 수 있다. */
interface Place {
  value: Value | undefined;
  /** '0:scores'처럼 함수의 깊이와 이름. 계산한 값이면 없다 */
  key?: string;
  path?: Path;
  owner?: Variable;
  /** 포인터면 가리키는 곳 */
  to?: Target;
}

const at = (value: Value | undefined, part: number | string): Value | undefined =>
  value !== null && typeof value === 'object' ? (value as Record<string, Value>)[part] : undefined;

function rootOf(depth: number, owner: Variable): Place {
  /* 매개변수로 받은 배열이면 원래 배열을 가리킨다. */
  return { value: owner.value, key: owner.of ? `${owner.of.depth}:${owner.of.name}` : `${depth}:${owner.name}`, path: [], owner, to: owner.to };
}

/** 배열의 칸이나 구조체의 멤버로 들어간다. */
function into(place: Place, part: number | string): Place {
  /* 구조체 속의 글자 배열은 문자열 하나로 적혀 있다. 그 안의 글자를 쓰면 멤버 전체를 쓴 것으로 본다. */
  if (typeof place.value === 'string' && place.path?.length) return { ...place, value: undefined, to: undefined };
  const path = [...(place.path ?? []), part];
  return { ...place, value: at(place.value, part), path, to: place.owner?.links?.[path.join('.')] };
}

/** 포인터가 가리키는 곳에서 by칸 떨어진 자리 */
function follow(step: Step, place: Place, by = 0): Place | undefined {
  const { to } = place;
  const owner = to && (to.depth < 0 ? step.heap : step.frames[to.depth]?.vars)?.find((v) => v.name === to.name);
  if (!owner) return undefined;
  const root = rootOf(to.depth, owner);
  return to.index === undefined ? root : into(root, to.index + by);
}

/** 식을 읽는다. used에는 거쳐 간 칸이 쌓인다. */
function parser(text: string, trace: Trace, step: Step, used: Place[]) {
  const tokens = text.match(/->|\+\+|--|[A-Za-z_]\w*|\d+|'(?:\\.|[^'])'|\S/g) ?? [];
  let i = 0;
  let inside = 0;
  const depth = step.frames.length - 1;
  const constant = (name: string) => trace.code.match(new RegExp(`^#define\\s+${name}\\s+(-?\\d+)\\s*$`, 'm'))?.[1];
  const number = ({ value }: Place): number => {
    if (typeof value !== 'string') return NaN;
    return /^'.'$/.test(value) ? value.charCodeAt(1) : Number(value);
  };
  const none: Place = { value: undefined };

  function factor(): Place {
    const token = tokens[i++];
    let place: Place;
    if (token === undefined) return none;
    if (token === '(') {
      place = sum();
      if (tokens[i++] !== ')') return none;
    } else if (token === '*') {
      place = follow(step, factor()) ?? none;
    } else if (/^\d|^'/.test(token)) {
      return { value: token };
    } else {
      const owner = step.frames[depth]?.vars.find((v) => v.name === token);
      place = owner ? rootOf(depth, owner) : { value: constant(token) };
    }
    for (;;) {
      if (tokens[i] === '[') {
        i++;
        inside++;
        const index = number(sum());
        inside--;
        if (tokens[i++] !== ']') return none;
        place = place.to ? (follow(step, place, index) ?? none) : into(place, index);
      } else if (tokens[i] === '.' || tokens[i] === '->') {
        const isArrow = tokens[i++] === '->';
        /* p->next->value는 next와 value를 모두 쓴다. */
        if (isArrow) used.push(place);
        const from = isArrow ? follow(step, place) : place;
        place = from ? into(from, tokens[i++]) : none;
      } else break;
    }
    /* 칸 번호에 쓴 배열(count[rolls[i]])은 usedCells가 따로 읽는다. */
    if (!inside) used.push(place);
    return place;
  }
  function chain(next: () => Place, signs: string[]): Place {
    let left = next();
    while (signs.includes(tokens[i])) {
      const sign = tokens[i++];
      const right = next();
      /* p + 2는 두 칸 뒤를 가리킨다. */
      if (left.to?.index !== undefined && /[+-]/.test(sign)) {
        const by = number(right) * (sign === '-' ? -1 : 1);
        left = { value: undefined, to: { ...left.to, index: left.to.index + by } };
        continue;
      }
      const a = number(left);
      const b = number(right);
      const result = { '+': a + b, '-': a - b, '*': a * b, '/': Math.trunc(a / b), '%': a % b }[sign]!;
      left = { value: Number.isFinite(result) ? String(result) : undefined };
    }
    return left;
  }
  const product = () => chain(factor, ['*', '/', '%']);
  const sum = (): Place => chain(product, ['+', '-']);
  return { sum, factor, isDone: () => i === tokens.length };
}

export function evaluate(text: string, trace: Trace, step: Step): Value | undefined {
  const { sum, isDone } = parser(text, trace, step, []);
  const { value } = sum();
  return isDone() ? value : undefined;
}

/** 줄이나 짚은 부분에서 문자열과 주석을 뺀 것 */
function codeOf(trace: Trace, step: Step): string {
  const line = trace.code.split('\n')[step.line - 1] ?? '';
  return (step.part ? line.slice(...step.part) : line).replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/\/\/.*$/, '');
}

const TYPE = String.raw`(?:struct\s+\w+|int|char|float|double|long long|[A-Z]\w*)`;

/** 방금 실행한 코드가 쓴 배열의 칸과 구조체의 멤버. { '0:scores': [[2]], '-1:#1': [['next']] }
    앞의 수는 그 변수가 있는 함수의 깊이다(main은 0, 빌린 메모리는 -1). */
export function usedCells(trace: Trace, step: Step, before?: Step): Record<string, Path[]> | undefined {
  let code = codeOf(trace, step);
  if (/\bsizeof\b/.test(code) && !/alloc\(/.test(code)) return undefined;
  /* 배열을 만드는 `int scores[5]`는 칸을 쓰는 것이 아니다. */
  code = code.replace(new RegExp(String.raw`^(\s*${TYPE}\s+)\w+(?:\[[^\]]*\])+`), '$1');
  const now = step.frames.at(-1)!;
  const cells: Record<string, Path[]> = {};
  const add = ({ key, path, owner }: Place) => {
    if (!key || !path?.length) return;
    /* 배열을 가리키는 포인터는 끝을 막 지난 칸까지 짚는다. */
    if (typeof path[0] === 'number' && (!Number.isInteger(path[0]) || (Array.isArray(owner?.value) && path[0] > owner.value.length))) return;
    (cells[key] ??= []).push(path);
  };
  /* `p = p->next`는 p가 이미 옮겨 간 뒤에 기록되었다. 오른쪽은 옮기기 전의 p로 읽는다. */
  const moved = code.match(/^\s*(\w+)\s*=(?!=)/)?.[1];
  const isMoved = moved !== undefined && now.vars.some((v) => v.name === moved && (v.to || v.type.endsWith('*')));
  const seen = isMoved && before?.frames.length === step.frames.length ? before : step;
  const reached = new Set<number>();
  /* 이름에서 시작하는 식을 왼쪽부터 하나씩 읽는다. `*p`, `(*p).hp`, `*(p + 2)`는 별표부터 읽는다. */
  for (const m of code.matchAll(/(?<![\w.>\])]\s*)\*\s*\(?\s*[A-Za-z_]\w*|(?<!->\s*)(?<![\w.])\(\s*\*\s*(?:\w+|\(\w+ [+-] \w+\))\s*\)|(?<!->\s*)(?<![\w.])[A-Za-z_]\w*(?=\s*(?:\[|\.|->))|\(\w+ [+-] \w+\)->/g)) {
    if (reached.has(m.index)) continue;
    const used: Place[] = [];
    const { factor } = parser(code.slice(m.index), trace, seen, used);
    factor();
    used.forEach(add);
    /* 칸 번호에 쓴 배열(count[rolls[i]])은 따로 읽는다. 이미 읽은 별표 뒤의 이름은 건너뛴다. */
    if (m[0].startsWith('*') || m[0].startsWith('(')) {
      const name = m[0].search(/[A-Za-z_]/);
      reached.add(m.index + name);
    }
  }
  /* 같은 칸을 두 번 짚지 않는다. */
  for (const key of Object.keys(cells)) {
    cells[key] = [...new Map(cells[key].map((path) => [path.join('.'), path])).values()];
  }
  return Object.keys(cells).length ? cells : undefined;
}

/** 방금 실행한 코드가 `*p`나 `p->`로 따라간 포인터들. `int* p`와 곱셈의 별표는 세지 않는다. */
export function followed(trace: Trace, step: Step): string[] | undefined {
  if (step.call) return undefined;
  const code = codeOf(trace, step);
  const pointers = new Set(step.frames.at(-1)!.vars.filter((v) => v.to).map((v) => v.name));
  const names = [
    ...[...code.matchAll(/(return\s*|[^\w\s)\]]\s*|^\s*)\*(\w+)/g)].map((m) => m[2]),
    ...[...code.matchAll(/(?<![\w.]|->)(\w+)->/g)].map((m) => m[1]),
  ].filter((name) => pointers.has(name));
  /* 옮겨 간 뒤에 기록된 포인터의 화살표는 이미 다음 것을 가리킨다. */
  const moved = code.match(/^\s*(\w+)\s*=(?!=)/)?.[1];
  const found = [...new Set(names)].filter((name) => name !== moved);
  return found.length ? found : undefined;
}
