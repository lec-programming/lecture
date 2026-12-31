// 포인터를 쓰는 프로그램(주제 06~09)에서 코드 속 변수 이름에 표시할 자리를 찾는다. int 변수인지
// int 포인터인지는 실행 기록의 타입을 따른다. 같은 이름도 함수마다 다를 수 있어 함수별로 본다.
// 변수 앞에 &가 붙은 &age는 통째로 한 번 더 감싸 포인터 값임을 보인다.
import type { Trace } from './loopSteps';

interface Mark {
  start: { line: number; character: number };
  end: { line: number; character: number };
  properties: { class: string };
}

/** 문자열, 글자, 주석 속의 낱말은 변수가 아니므로 같은 길이의 빈칸으로 가린다. */
const hide = (code: string) =>
  code.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (text) => text.replace(/[^\n]/g, ' '));

export function varMarks(trace: Trace): Mark[] {
  const kinds = new Map<string, Map<string, string>>();
  for (const { frames } of trace.steps) {
    for (const { name, vars } of frames) {
      const found = kinds.get(name) ?? new Map<string, string>();
      kinds.set(name, found);
      /* 배열도 값을 담는 곳이라 변수와 같은 모양으로 표시한다. */
      for (const v of vars) found.set(v.name, v.type.endsWith('*') ? 'is-pointer' : 'is-plain');
    }
  }
  const marks: Mark[] = [];
  let inside: Map<string, string> | undefined;
  hide(trace.code.trimEnd()).split('\n').forEach((text, line) => {
    const head = text.match(/^\w[\w\s*]*?(\w+)\(.*\)\s*\{/);
    if (head) inside = kinds.get(head[1]);
    /* `p->hp`, `slime.hp`의 hp는 멤버의 이름이라 같은 이름의 변수가 있어도 표시하지 않는다. */
    for (const { 0: word, index } of text.matchAll(/(?<!\.|->|\w)[A-Za-z_]\w*/g)) {
      const kind = inside?.get(word);
      if (!kind) continue;
      marks.push({
        start: { line, character: index },
        end: { line, character: index + word.length },
        properties: { class: `ct-mark ${kind}` },
      });
    }
    /* 앞에 이름이나 닫는 괄호가 있으면 두 값을 잇는 &이고, 둘이 붙어 있으면 &&이다. */
    for (const { 0: whole, index } of inside ? text.matchAll(/(?<![\w)\]&]\s*)&(?!&)\s*[A-Za-z_]\w*(?:\[[^\]]*\]|(?:\.|->)\w+)*/g) : []) {
      marks.push({
        start: { line, character: index },
        end: { line, character: index + whole.length },
        properties: { class: 'ct-mark is-address' },
      });
    }
    if (text.startsWith('}')) inside = undefined;
  });
  return marks;
}
