/** −와 + 단추가 달린 수 하나. 바꾸면 onChange를 부른다. */
export interface Dial {
  value: number;
}

/**
 * root 안의 [data-pl-dial=이름]을 찾아 단추를 붙인다. 범위는 data-min, data-max이고
 * 처음 값은 data-value이다.
 */
export function setupDials(root: HTMLElement, onChange: () => void) {
  const dials: Record<string, Dial> = {};
  for (const box of root.querySelectorAll<HTMLElement>('[data-pl-dial]')) {
    const { plDial, min, max, value, by = '1' } = box.dataset;
    const dial: Dial = { value: Number(value) };
    const [less, more] = box.querySelectorAll('button');
    const shown = box.querySelector('b')!;
    const draw = () => {
      shown.textContent = String(dial.value);
      less.disabled = dial.value <= Number(min);
      more.disabled = dial.value >= Number(max);
    };
    for (const [button, step] of [[less, -Number(by)], [more, Number(by)]] as const) {
      button.addEventListener('click', () => {
        dial.value += step;
        draw();
        onChange();
      });
    }
    draw();
    dials[plDial!] = dial;
  }
  return dials;
}
