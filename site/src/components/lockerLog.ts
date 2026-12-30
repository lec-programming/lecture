// 사물함 데모에서 한 일을 C 코드로 쌓아 보인다. `코드 // 결과`로 적으면 결과를 흐리게 쓴다.
// 처음부터 있던 given줄은 지금 한 일로 짚지 않는다.
export function writeLog(log: HTMLElement, lines: string[], given: number) {
  log.replaceChildren(
    ...lines.map((text, i) => {
      const line = document.createElement('div');
      const [code, out] = text.split(' // ');
      line.textContent = code;
      if (out) {
        const note = document.createElement('i');
        note.textContent = `  // ${out}`;
        line.append(note);
      }
      line.classList.toggle('is-now', i === lines.length - 1 && i >= given);
      return line;
    }),
  );
  log.scrollTop = log.scrollHeight;
}
