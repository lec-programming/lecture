// 화면 녹화처럼 움직이는 데모(AgentFilm, TeamFilm, ContextFilm, SearchFilm, RealFilm)의 데이터와 움직임. 틀은 Film.astro에 있다.
//
// 걸음(step)은 커서가 한 번 움직이는 단위다. `다음`은 사람이 나서는 걸음에서 시작해 그 뒤로 AI가 하는 걸음까지
// 한 번에 간다. 그래서 `다음`을 누른 횟수가 곧 사람이 개입한 횟수다. every를 주면 걸음마다 멈춘다.

export interface Step {
  /** 이름이 AI로 끝나면 AI가 하는 걸음 */
  who: string;
  say: string;
  /** 커서가 차례로 가는 곳(data-af-spot). 없으면 채팅창에 글만 쓴다. */
  path?: string[];
  /** 첫 곳에서 집어 마지막 곳에 내려놓는 것 */
  carry?: string;
  /** 앞 걸음에 이어지는 일이라 개입한 횟수에 더하지 않는다(적고 나서 보내기). */
  isSame?: boolean;
}
/** from부터 to까지의 걸음에서 보인다. */
interface Range {
  from: number;
  to?: number;
}
export interface Message extends Range {
  who: string;
  /** 여럿이 쓰는 대화방에서만 이름을 붙인다. */
  name?: string;
  chip?: string;
  text?: string;
  code?: string;
  ask?: string;
  /** 지난 허락. 단추 대신 무엇을 실행했는지만 남긴다. */
  ran?: string;
  spot?: string;
}
export interface Shown extends Range {
  lines: string[];
  fresh?: number[];
}
export interface Pane {
  /** 창의 이름 옆에 이미 적었으면 비운다. */
  title: string;
  spot: string;
  kind: 'code' | 'term' | 'note';
  shown: Shown[];
  /** 코드의 첫 줄 번호 */
  first?: number;
}
export interface Window {
  title?: string;
  note?: string;
  messages?: Message[];
  input?: { spot: string; text: string };
  /** 창마다 AI가 다르면 그 AI의 이름. 답을 쓰는 표시가 이 창에만 나온다. */
  owner?: string;
  knows?: (Range & { text: string; isWrong?: boolean })[];
  panes?: Pane[];
}
export interface Cursor {
  who: string;
  /** 처음 나오는 곳이자, 누르던 단추가 사라지면 돌아가는 곳 */
  home: string;
  /** 다른 커서와 겹치지 않게 옆으로 비키는 만큼(0~1) */
  shift?: number;
}
export interface Mode {
  id: string;
  label?: string;
  note?: string;
  steps: Step[];
  cursors: Cursor[];
  windows?: Window[];
}

export const isAI = (who: string) => who.endsWith('AI');

const glide = 750;
const hold = 500;

function setup(root: HTMLElement) {
  const act = (name: string) => root.querySelector<HTMLButtonElement>(`[data-lk-act="${name}"]`)!;
  const picks = [...root.querySelectorAll<HTMLButtonElement>('[data-af-pick]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-af-mode]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const every = root.dataset.every !== undefined;
  let panel = panels[0];
  let steps: Step[] = [];
  /* 한 번에 가는 묶음의 마지막 걸음 */
  let ends: number[] = [];
  let at = 0;
  let isPlaying = false;
  let isRunning = false;
  /* 새로 누를 때마다 올린다. 앞에서 기다리던 움직임은 번호가 달라져 멈춘다. */
  let turn = 0;

  const all = (query: string) => [...panel.querySelectorAll<HTMLElement>(query)];
  const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
  const last = () => steps.length - 1;
  const beat = () => ends.findIndex((end) => at <= end);
  /* 보이는 것 가운데 마지막 것을 고른다(답이 둘이면 새 답). */
  const spot = (name: string) => all(`[data-af-spot="${name}"]`).filter((el) => el.offsetParent).at(-1);

  function look(name: string | null) {
    const target = name === null ? undefined : spot(name);
    for (const el of all('[data-af-spot]')) el.classList.toggle('is-look', el === target);
  }
  function place(cursor: HTMLElement, name: string, isMoving: boolean) {
    const target = spot(name);
    const outer = panel.getBoundingClientRect();
    if (!target || !outer.width) return;
    const box = target.getBoundingClientRect();
    const x = Number(target.dataset.aim ?? 0.5) + Number(cursor.dataset.shift ?? 0);
    cursor.hidden = false;
    cursor.classList.toggle('is-moving', isMoving);
    cursor.style.left = `${((box.left + box.width * x - outer.left) / outer.width) * 100}%`;
    cursor.style.top = `${((box.top + box.height * Number(target.dataset.aimY ?? 0.5) - outer.top) / outer.height) * 100}%`;
  }
  /* 걸음 at이 끝난 모습. 커서는 저마다 마지막으로 간 곳에 둔다. */
  function draw() {
    for (const part of all('[data-from]')) part.hidden = at < Number(part.dataset.from) || at > Number(part.dataset.to);
    for (const el of all('[data-af-typing]')) el.hidden = true;
    for (const log of all('[data-af-log]')) log.scrollTop = log.scrollHeight;
    look(null);
    const rest = (who?: string) => steps.slice(0, at + 1).findLast((step) => step.who === who && step.path)?.path!.at(-1);
    for (const cursor of all('[data-af-cursor]')) {
      const who = cursor.dataset.afCursor;
      /* 지금 움직이는 커서와 같은 곳에 있으면 겹치므로 감춘다. */
      const name = who !== steps[at].who && rest(who) === rest(steps[at].who) && !cursor.dataset.shift ? undefined : rest(who);
      cursor.hidden = !name;
      cursor.querySelector<HTMLElement>('[data-af-carry]')!.hidden = true;
      if (name) place(cursor, spot(name) ? name : cursor.dataset.home!, false);
      cursor.classList.toggle('is-idle', who !== steps[at].who);
    }
    const tally = root.querySelector('[data-af-tally]');
    if (tally) {
      const count = String(steps.slice(1, at + 1).filter(({ who, isSame }) => !isAI(who) && !isSame).length);
      tally.classList.toggle('is-up', Number(count) > Number(tally.textContent));
      tally.textContent = count;
    }
  }
  function tell() {
    const { who, say } = steps[at];
    const badge = root.querySelector('[data-af-who]')!;
    badge.textContent = who;
    badge.classList.toggle('is-ai', isAI(who));
    root.querySelector('[data-af-say]')!.textContent = say;
    root.querySelector('[data-lk-count]')!.textContent = `${beat()} / ${ends.length - 1}`;
    act('back').disabled = at === 0;
    act('next').disabled = at === last();
    act('play').textContent = isPlaying ? '멈춤' : at === last() ? '다시 재생' : '재생';
  }
  function jump(to: number) {
    turn += 1;
    isRunning = false;
    at = to;
    tell();
    draw();
  }
  async function forward(mine: number) {
    at += 1;
    tell();
    const { who, path, carry } = steps[at];
    if (still.matches) return draw();
    for (const el of all('[data-af-cursor]')) el.classList.toggle('is-idle', el.dataset.afCursor !== who);
    const cursor = all('[data-af-cursor]').find((el) => el.dataset.afCursor === who);
    if (!path || !cursor) {
      for (const el of all('[data-af-typing]')) el.hidden = (el.dataset.owner ?? who) !== who;
      for (const log of all('[data-af-log]')) log.scrollTop = log.scrollHeight;
      await wait(glide + hold);
      if (mine !== turn) return;
    } else {
      const card = cursor.querySelector<HTMLElement>('[data-af-carry]')!;
      if (cursor.hidden) {
        place(cursor, cursor.dataset.home!, false);
        cursor.getBoundingClientRect();
      }
      for (const [i, name] of path.entries()) {
        place(cursor, name, true);
        await wait(glide);
        if (mine !== turn) return;
        look(name);
        if (carry && i === 0) {
          card.textContent = carry;
          card.hidden = false;
        }
        await wait(hold);
        if (mine !== turn) return;
      }
    }
    draw();
  }
  /* 걸음 to까지 움직인다. 사람이 나서기 전에는 조금 더 쉰다. */
  async function run(to: number) {
    const mine = ++turn;
    isRunning = true;
    while (at < to) {
      await forward(mine);
      if (mine !== turn) return;
      if (at < to) await wait(every || !isAI(steps[at + 1].who) ? 1500 : 900);
      if (mine !== turn) return;
    }
    isRunning = false;
    isPlaying = false;
    tell();
  }
  function choose(id: string) {
    panel = panels.find((el) => el.dataset.afMode === id)!;
    steps = JSON.parse(panel.dataset.steps!);
    ends = steps.map((_, i) => i).filter((i) => i === last() || every || !isAI(steps[i + 1].who));
    for (const el of panels) el.classList.toggle('is-off', el !== panel);
    for (const pick of picks) pick.setAttribute('aria-pressed', String(pick.dataset.afPick === id));
    isPlaying = false;
    jump(0);
  }

  for (const pick of picks) pick.addEventListener('click', () => choose(pick.dataset.afPick!));
  act('play').addEventListener('click', () => {
    if (isPlaying) {
      isPlaying = false;
      return jump(at);
    }
    jump(at === last() ? 0 : at);
    isPlaying = true;
    tell();
    run(last());
  });
  act('back').addEventListener('click', () => {
    isPlaying = false;
    jump(ends[Math.max(0, beat() - 1)]);
  });
  act('next').addEventListener('click', () => {
    isPlaying = false;
    /* 움직이는 도중에 누르면 하던 묶음을 끝내고 다음으로 간다. */
    if (isRunning) jump(ends[beat()]);
    if (at === last()) return;
    run(at < ends[beat()] ? ends[beat()] : ends[beat() + 1]);
    tell();
  });
  /* 창 크기가 바뀌면 커서를 다시 놓는다. */
  new ResizeObserver(() => {
    if (!isRunning) draw();
  }).observe(root.querySelector('.af-modes')!);
  choose(panels[0].dataset.afMode!);
}

export function setupFilms() {
  document.querySelectorAll<HTMLElement>('[data-film]').forEach(setup);
}
