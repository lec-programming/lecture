// 쪽지에서 사물함까지 가는 화살표의 길. 위로, 옆으로, 다시 위로 간다. 끝이 곧게 올라가야
// 화살촉과 어긋나지 않는다.
// 쪽지가 둘이면 lane으로 옆으로 가는 높이를 달리해 선이 겹치지 않게 한다.
export function lockerArrow(scene: Element, memo: Element, locker: Element, lane = 0.75) {
  const base = scene.getBoundingClientRect();
  const from = memo.getBoundingClientRect();
  const to = locker.getBoundingClientRect();
  const em = parseFloat(getComputedStyle(scene).fontSize);
  const x1 = from.left + from.width / 2 - base.left;
  const y1 = from.top - base.top - em * 0.25;
  const x2 = to.left + to.width / 2 - base.left;
  const y2 = to.bottom - base.top + em * 0.3;
  const mid = y1 - em * lane;
  const side = Math.sign(x2 - x1);
  const r = Math.min(em * 0.6, Math.abs(x2 - x1) / 2);
  return {
    line: `M${x1} ${y1}Q${x1} ${mid} ${x1 + side * r} ${mid}H${x2 - side * r}Q${x2} ${mid} ${x2} ${mid - r}V${y2}`,
    head: `M${x2 - em * 0.4} ${y2 + em * 0.5}L${x2} ${y2}L${x2 + em * 0.4} ${y2 + em * 0.5}`,
  };
}
