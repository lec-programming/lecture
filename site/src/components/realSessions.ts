// 실제 codespace에서 차례대로 찍은 화면. RealFilm이 쓴다. 두 번 모두 2026년 12월에 한 번 부탁한 것이다.
//
// 좌표는 캡처의 픽셀이다. 다시 찍으면 함께 고친다. AI 말은 찍힌 그대로고, 설명만 내가 붙였다.
import type { Step } from './film';

export type Box = [x: number, y: number, width: number, height: number];
export interface Frame {
  file: string;
  /** 이 화면에서 볼 곳 */
  mark?: Box;
  /** 좁은 화면에서는 볼 곳이 있는 반쪽만 보여 준다. */
  half: 'code' | 'middle' | 'chat';
  step: Step;
}
export interface Session {
  title: string;
  frames: Frame[];
  /** 커서가 가는 곳. 너비가 0이면 글을 가리지 않으려고 글 옆의 한 점을 고른 것이다. */
  spots: Record<string, Box>;
}

/** 매번 물어보기로 파일 하나를 고친다. 화면은 assets/agent/steps에 있다. */
const steps: Session = {
  title: '실제 codespace',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [100, 208, 330, 40],
      step: { who: '나', say: '3으로 나누면 1원이 남습니다.\n모은 돈이 9999원이 됩니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [764, 788, 535, 87],
      step: { who: '나', say: 'split.c를 붙이고 부탁을 적습니다.', path: ['chip', 'input'], carry: 'split.c' },
    },
    {
      file: 'reading',
      half: 'chat',
      mark: [770, 362, 392, 68],
      step: { who: '나', say: '보냅니다.\nAI가 split.c부터 열어 읽습니다.', path: ['send'], isSame: true },
    },
    {
      file: 'thinking',
      half: 'chat',
      mark: [770, 403, 520, 200],
      step: { who: 'AI', say: '어떻게 고칠지 생각합니다.\n1원은 한 사람이 더 내기로 합니다.', path: ['think'] },
    },
    {
      file: 'edited',
      half: 'code',
      mark: [74, 184, 568, 149],
      step: { who: 'AI', say: 'split.c를 직접 고칩니다.\n초록은 더한 줄, 빨강은 지운 줄입니다.', path: ['lines'] },
    },
    {
      file: 'waiting',
      half: 'chat',
      mark: [764, 588, 536, 128],
      step: { who: 'AI', say: '실행해도 되는지 묻습니다.\n답할 때까지 기다립니다.', path: ['ask'] },
    },
    {
      file: 'done',
      half: 'chat',
      mark: [768, 256, 530, 50],
      step: { who: '나', say: '명령을 읽습니다.\n컴파일하고 실행하는 명령입니다.\nAllow Once를 누릅니다.', path: ['ask', 'allow'] },
    },
    {
      file: 'ran',
      half: 'code',
      mark: [16, 744, 214, 52],
      step: { who: '나', say: '말만 믿지 않고 직접 실행합니다.\n모은 돈이 10000원입니다.', path: ['run'] },
    },
    {
      file: 'again',
      half: 'chat',
      mark: [764, 757, 536, 119],
      step: { who: '나', say: '다른 수로도 확인합니다.\n7명일 때를 부탁합니다.', path: ['input'] },
    },
    {
      file: 'sent',
      half: 'chat',
      mark: [770, 520, 470, 92],
      step: { who: '나', say: '보냅니다.\nAI가 다시 일을 시작합니다.', path: ['send'], isSame: true },
    },
    {
      file: 'waiting-again',
      half: 'chat',
      mark: [764, 530, 536, 186],
      step: { who: 'AI', say: '이번에도 묻습니다.\nsplit.c는 고치지 않는다고 합니다.', path: ['ask'] },
    },
    {
      file: 'table',
      half: 'chat',
      mark: [770, 486, 270, 182],
      step: { who: '나', say: '명령에 rm이 있어 읽어 봅니다.\n임시 파일만 지우니 허락합니다.', path: ['ask', 'allow'] },
    },
    {
      file: 'kept',
      half: 'code',
      mark: [72, 184, 482, 108],
      step: { who: '나', say: '첫 사람이 4원을 더 냅니다.\n이대로 괜찮으면 유지,\n아니면 실행 취소를 누릅니다.', path: ['rows', 'keep'] },
    },
  ],
  spots: {
    chip: [772, 765, 84, 22],
    input: [1090, 815, 0, 0],
    send: [1267, 843, 25, 25],
    think: [1180, 385, 0, 0],
    lines: [645, 210, 0, 0],
    ask: [1045, 684, 0, 0],
    allow: [773, 685, 84, 25],
    run: [624, 8, 21, 21],
    rows: [950, 545, 0, 0],
    keep: [1151, 727, 38, 25],
  },
};

/** Allow all로 파일 여러 개짜리 프로그램을 만든다. 화면은 assets/agent/build에 있다. */
const build: Session = {
  title: 'Allow all',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [6, 121, 184, 50],
      step: { who: '나', say: '더하기만 하는 빈 프로젝트입니다.\nsrc에는 main.c 하나뿐입니다.', path: ['input'] },
    },
    {
      file: 'menu',
      half: 'chat',
      mark: [776, 790, 344, 58],
      step: { who: '나', say: '권한을 Allow all로 바꿉니다.\n이제 하나하나 묻지 않습니다.', path: ['mode'] },
    },
    {
      file: 'warning',
      half: 'middle',
      mark: [353, 327, 517, 295],
      step: { who: '나', say: '경고가 먼저 나옵니다.\n파일 편집도 터미널 명령도\n묻지 않고 한다고 합니다.', path: ['all'], isSame: true },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [807, 780, 450, 142],
      step: { who: '나', say: '활성화를 누르고 부탁합니다.\n파일은 여러 개로 나누게 합니다.', path: ['enable', 'input'], isSame: true },
    },
    {
      file: 'reading',
      half: 'chat',
      mark: [814, 400, 420, 284],
      step: { who: '나', say: '보냅니다.\nAI가 파일 여섯 개부터 읽습니다.', path: ['send'], isSame: true },
    },
    {
      file: 'naming',
      half: 'chat',
      mark: [814, 550, 440, 168],
      step: { who: 'AI', say: '만들 파일을 스스로 정합니다.\n절반 넘게 시험용 파일입니다.', path: ['work'] },
    },
    {
      file: 'files',
      half: 'code',
      mark: [6, 145, 184, 76],
      step: { who: 'AI', say: '새 파일 둘이 생겼습니다.\nmain.c도 고쳤습니다.\n한 번도 묻지 않았습니다.', path: ['tree'] },
    },
    {
      file: 'tested',
      half: 'chat',
      mark: [846, 266, 402, 142],
      step: { who: 'AI', say: '스스로 컴파일하고 시험합니다.\nok는 통과했다는 뜻입니다.', path: ['work'] },
    },
    {
      file: 'failed',
      half: 'chat',
      mark: [846, 623, 402, 48],
      step: { who: 'AI', say: 'python3가 없어 실패했습니다.\n멈추지 않고\n다른 방법을 찾습니다.', path: ['work'] },
    },
    {
      file: 'done',
      half: 'chat',
      mark: [812, 235, 446, 205],
      step: { who: 'AI', say: '1분 16초 만에 끝났습니다.\n바뀐 파일은 21개입니다.', path: ['work'] },
    },
    {
      file: 'march',
      half: 'code',
      mark: [216, 731, 189, 171],
      step: { who: '나', say: '직접 실행해 봅니다.\n2027년 3월 달력이 맞습니다.', path: ['run'] },
    },
    {
      file: 'asked-color',
      half: 'chat',
      mark: [807, 803, 450, 118],
      step: { who: '나', say: '보고 나니 바라는 것이 생깁니다.\n쉬는 날을 빨간색으로 부탁합니다.', path: ['input'], isSame: true },
    },
    {
      file: 'question',
      half: 'chat',
      mark: [807, 438, 450, 325],
      step: { who: '나', say: '보냅니다. 그런데 AI가 묻습니다.\n허락이 아니라\n어느 나라 공휴일인지입니다.', path: ['send'], isSame: true },
    },
    {
      file: 'answered',
      half: 'chat',
      mark: [807, 583, 450, 180],
      step: { who: '나', say: '대한민국, 대체공휴일 포함,\n2027년이라고 답합니다.\n정하는 것은 내 일입니다.', path: ['answer', 'next'] },
    },
    {
      file: 'web',
      half: 'chat',
      mark: [814, 320, 440, 394],
      step: { who: '나', say: '제출합니다.\nAI가 웹에서 공휴일을 찾습니다.\n사이트에 갈 때도 묻지 않습니다.', path: ['next'], isSame: true },
    },
    {
      file: 'holidays',
      half: 'chat',
      mark: [814, 268, 440, 146],
      step: { who: 'AI', say: '공휴일 파일을 새로 만듭니다.\n시험용 파일도 함께 만듭니다.', path: ['work'] },
    },
    {
      file: 'more-files',
      half: 'code',
      mark: [6, 196, 184, 51],
      step: { who: 'AI', say: '공휴일 파일 둘이 생겼습니다.\n바뀐 파일은 모두 35개입니다.', path: ['tree'] },
    },
    {
      file: 'done-color',
      half: 'chat',
      mark: [812, 515, 446, 200],
      step: { who: 'AI', say: '1분 31초 만에 끝났습니다.\n시험 13개를 통과했다고 합니다.', path: ['work'] },
    },
    {
      file: 'may',
      half: 'code',
      mark: [216, 803, 266, 38],
      step: { who: '나', say: '이번에는 5월을 봅니다.\n날짜는 맞고 이름이 옛것입니다.\n근로자의 날은 2025년에\n노동절로 바뀌었습니다.', path: ['run'] },
    },
    {
      file: 'asked-name',
      half: 'chat',
      mark: [807, 803, 450, 118],
      step: { who: '나', say: '시험을 통과해도 틀렸습니다.\n무엇이 틀렸는지 적습니다.', path: ['input'], isSame: true },
    },
    {
      file: 'fixing',
      half: 'chat',
      mark: [814, 520, 420, 192],
      step: { who: '나', say: '보냅니다.\nAI가 세 파일을 고치고\n다시 시험합니다.', path: ['send'], isSame: true },
    },
    {
      file: 'may-again',
      half: 'code',
      mark: [216, 803, 266, 38],
      step: { who: '나', say: '다시 실행해 확인합니다.\n노동절로 바뀌었습니다.', path: ['run'] },
    },
    {
      file: 'kept',
      half: 'code',
      mark: [6, 145, 184, 128],
      step: { who: '나', say: '유지를 눌러 받아들입니다.\nU는 새로 생긴 파일,\nM은 고친 파일입니다.', path: ['keep'], isSame: true },
    },
  ],
  spots: {
    mode: [1022, 930, 124, 20],
    all: [990, 815, 0, 0],
    enable: [801, 586, 58, 26],
    input: [1140, 858, 0, 0],
    send: [1225, 889, 24, 24],
    work: [1180, 725, 0, 0],
    tree: [150, 330, 0, 0],
    run: [698, 7, 22, 22],
    answer: [1130, 700, 0, 0],
    next: [1209, 733, 38, 24],
    keep: [1109, 773, 38, 25],
  },
};

export const sessions = { steps, build };
