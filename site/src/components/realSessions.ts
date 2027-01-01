// 실제 화면을 차례대로 찍은 것. RealFilm이 쓴다. steps에서 add까지는 2026년 12월, 나머지는 2027년 1월에 찍었다.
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
  /** 개입한 횟수를 세지 않는다. AI에게 일을 맡기는 화면이 아닐 때 */
  isUncounted?: boolean;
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

/** 짧게 부탁한 것과 네 조각을 넣은 것을 견준다. 화면은 assets/agent/pieces에 있다. */
const pieces: Session = {
  title: '두 번 부탁',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [78, 106, 396, 208],
      step: { who: '나', say: '같은 파일을 두 번 부탁합니다.\n처음은 짧게,\n다음은 네 조각을 넣습니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [641, 881, 543, 94],
      step: { who: '나', say: '권한은 Allow all로 바꿉니다.\n짧게 한 줄만 적습니다.', path: ['mode', 'input'] },
    },
    {
      file: 'reading',
      half: 'chat',
      mark: [647, 336, 506, 302],
      step: { who: '나', say: '보냅니다.\nAI가 다른 파일까지\n두루 읽습니다.', path: ['send'], isSame: true },
    },
    {
      file: 'edited',
      half: 'chat',
      mark: [647, 639, 240, 84],
      step: { who: 'AI', say: 'split.c만 고치지 않았습니다.\n말하지 않은 README.md도\n고쳤습니다.', path: ['work'] },
    },
    {
      file: 'done',
      half: 'chat',
      mark: [647, 268, 537, 140],
      step: { who: 'AI', say: '30초 만에 끝났습니다.\n교안과 슬라이드는 없어서\n못 고쳤다고 합니다.', path: ['work'] },
    },
    {
      file: 'ran',
      half: 'code',
      mark: [22, 793, 204, 53],
      step: { who: '나', say: '10000원은 맞습니다.\n그런데 누가 더 낼지도,\n나오는 말도 AI가 정했습니다.', path: ['run'] },
    },
    {
      file: 'confirm',
      half: 'middle',
      mark: [301, 441, 547, 122],
      step: { who: '나', say: '바라던 것이 아니니 되돌립니다.\n실행 취소를 누르면\n정말 되돌릴지 묻습니다.', path: ['undo'], isSame: true },
    },
    {
      file: 'undone',
      half: 'code',
      mark: [78, 106, 396, 208],
      step: { who: '나', say: '예를 누릅니다.\n두 파일이 처음 모습으로\n돌아왔습니다.', path: ['yes'], isSame: true },
    },
    {
      file: 'asked-again',
      half: 'chat',
      mark: [641, 808, 543, 167],
      step: { who: '나', say: '새 채팅을 엽니다.\n이번에는 문제, 바라는 결과,\n건드리지 말 것,\n확인하는 방법을 다 적습니다.', path: ['new', 'input'] },
    },
    {
      file: 'working',
      half: 'chat',
      step: { who: '나', say: '보냅니다.\n새 채팅은 권한도 처음으로\n돌아가 다시 바꿔 두었습니다.', path: ['send'], isSame: true },
    },
    {
      file: 'edited-again',
      half: 'code',
      mark: [86, 218, 445, 110],
      step: { who: 'AI', say: '이번에는 split.c만 고칩니다.\n변수 이름도 그대로입니다.', path: ['lines'] },
    },
    {
      file: 'done-again',
      half: 'chat',
      mark: [655, 388, 525, 88],
      step: { who: 'AI', say: '부탁한 대로 실행한 결과까지\n보여 줍니다.', path: ['work'] },
    },
    {
      file: 'ran-again',
      half: 'code',
      mark: [22, 792, 262, 54],
      step: { who: '나', say: '그래도 직접 실행합니다.\n첫 사람이 1원을 더 내고\n모은 돈은 10000원입니다.', path: ['run'] },
    },
    {
      file: 'kept',
      half: 'code',
      step: { who: '나', say: '바라던 대로이니 유지합니다.\n적은 만큼만 내 뜻대로 됩니다.', path: ['keep'], isSame: true },
    },
  ],
  spots: {
    mode: [860, 985, 110, 18],
    input: [1110, 912, 0, 0],
    send: [1150, 941, 24, 24],
    work: [1140, 770, 0, 0],
    lines: [545, 225, 0, 0],
    run: [527, 8, 22, 22],
    undo: [1078, 818, 62, 25],
    yes: [805, 523, 28, 26],
    new: [1048, 8, 22, 22],
    keep: [1029, 818, 38, 25],
  },
};

/** 모르는 함수를 설명받고 직접 확인한다. 화면은 assets/agent/explain에 있다. */
const explain: Session = {
  title: '설명 부탁하기',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [78, 106, 352, 202],
      step: { who: '나', say: 'mystery는 무엇을 할까요?\n묻기 전에 먼저 짐작해 봅니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [641, 833, 543, 142],
      step: { who: '나', say: '설명과 예를 부탁합니다.\n읽기만 할 때는\n고치지 말라고 꼭 적습니다.', path: ['input'] },
    },
    {
      file: 'answer',
      half: 'chat',
      mark: [647, 314, 480, 142],
      step: { who: '나', say: '보냅니다.\n자릿수를 거꾸로 뒤집는답니다.\n1200은 21이 된다고 합니다.', path: ['send'], isSame: true },
    },
    {
      file: 'ran',
      half: 'code',
      mark: [22, 793, 56, 53],
      step: { who: '나', say: '믿기 전에 실행합니다.\n0021이 아니라 21입니다.\nAI가 든 예가 모두 맞습니다.', path: ['run'] },
    },
    {
      file: 'asked-diagram',
      half: 'chat',
      mark: [641, 825, 543, 150],
      step: { who: '나', say: '어떻게 움직이는지도 봅니다.\nmermaid 구조도로\n그려 달라고 합니다.', path: ['input'] },
    },
    {
      file: 'diagram',
      half: 'chat',
      mark: [657, 330, 336, 452],
      step: { who: '나', say: '보냅니다. 그림이 나옵니다.\nn이 0보다 크면\n왼쪽 길을 돌고 돌아옵니다.', path: ['send'], isSame: true },
    },
    {
      file: 'diagram',
      half: 'chat',
      mark: [980, 460, 195, 195],
      step: { who: '나', say: '-5를 넣으면 어느 길일까요?\n바로 아니요로 갑니다.\n그러면 0이 나올 것입니다.', path: ['no'], isSame: true },
    },
    {
      file: 'changed',
      half: 'code',
      mark: [114, 393, 262, 24],
      step: { who: '나', say: '정말 그런지 해 봅니다.\n1200을 -5로 직접 바꿉니다.', path: ['line'] },
    },
    {
      file: 'ran-again',
      half: 'code',
      mark: [22, 826, 40, 20],
      step: { who: '나', say: '실행하니 0입니다.\n이 함수는 음수에 쓸 수 없습니다.\nAI가 양의 정수라고 한 것이\n이 뜻이었습니다.', path: ['run'], isSame: true },
    },
  ],
  spots: {
    input: [1110, 912, 0, 0],
    send: [1150, 941, 24, 24],
    run: [527, 8, 22, 22],
    no: [1120, 555, 0, 0],
    line: [400, 405, 0, 0],
  },
};

/** 기능을 하나 더하다 엉켜서 되돌리고 다시 부탁한다. 화면은 assets/agent/add에 있다. */
const add: Session = {
  title: '기능 더하기',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [116, 130, 152, 24],
      step: { who: '나', say: '수를 맞히는 게임입니다.\n답이 늘 37이라\n두 번째부터 재미없습니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [641, 808, 543, 167],
      step: { who: '나', say: '네 조각을 갖춰 부탁합니다.\n할 때마다 답이 달라지게 합니다.', path: ['input'] },
    },
    {
      file: 'hard',
      half: 'code',
      mark: [78, 196, 456, 133],
      step: { who: '나', say: '보냅니다.\n배운 적 없는 코드가\n여섯 줄이나 생깁니다.', path: ['send'], isSame: true },
    },
    {
      file: 'done',
      half: 'chat',
      mark: [647, 386, 344, 102],
      step: { who: 'AI', say: '두 번 실행하니 44와 10입니다.\n부탁한 대로 되기는 했습니다.', path: ['work'] },
    },
    {
      file: 'asked-easy',
      half: 'chat',
      mark: [641, 801, 543, 174],
      step: { who: '나', say: '읽지 못하는 줄은\n그냥 두지 않습니다.\n더 쉽게 고쳐 달라고 합니다.', path: ['input'] },
    },
    {
      file: 'shorter',
      half: 'code',
      mark: [78, 306, 456, 23],
      step: { who: '나', say: '보냅니다.\n11번 줄만 짧아졌습니다.\n나머지는 그대로 어렵습니다.', path: ['send'], isSame: true },
    },
    {
      file: 'asked-line',
      half: 'chat',
      mark: [641, 849, 543, 126],
      step: { who: '나', say: '여섯 줄을 한 줄로\n줄여 달라고 합니다.', path: ['input'] },
    },
    {
      file: 'question',
      half: 'chat',
      mark: [641, 498, 543, 307],
      step: { who: '나', say: '보냅니다. AI가 되묻습니다.\n줄이면 같은 초에는\n답이 같을 수 있답니다.', path: ['send'], isSame: true },
    },
    {
      file: 'answered',
      half: 'chat',
      mark: [662, 712, 502, 36],
      step: { who: '나', say: '보기에 바라는 것이 없습니다.\n그래도 괜찮다고 직접 적습니다.', path: ['answer'] },
    },
    {
      file: 'same',
      half: 'chat',
      mark: [647, 656, 537, 98],
      step: { who: '나', say: '제출합니다.\n완료라는데 바뀐 줄이 없습니다.\n읽어 보니 고치지 않았답니다.', path: ['submit'], isSame: true },
    },
    {
      file: 'undone',
      half: 'code',
      mark: [116, 130, 152, 24],
      step: { who: '나', say: '한 번 더 부탁해도 똑같습니다.\n붙잡고 있지 않고\n실행 취소로 되돌립니다.', path: ['undo'] },
    },
    {
      file: 'asked-again',
      half: 'chat',
      mark: [641, 833, 543, 142],
      step: { who: '나', say: '새 채팅에서 다시 부탁합니다.\n처음에 빠뜨린 것을 넣습니다.\n짧고 쉬운 코드로 해 줘.', path: ['new', 'input'] },
    },
    {
      file: 'easy',
      half: 'code',
      mark: [78, 86, 456, 157],
      step: { who: '나', say: '보냅니다.\n이번에는 네 줄만 더했습니다.\n읽을 수 있는 코드입니다.', path: ['send'], isSame: true },
    },
    {
      file: 'played',
      half: 'code',
      mark: [22, 775, 214, 174],
      step: { who: '나', say: '직접 해 봅니다.\n답은 37이 아니라 93입니다.\n7번 만에 맞혔습니다.', path: ['run'] },
    },
    {
      file: 'kept',
      half: 'code',
      mark: [56, 86, 346, 134],
      step: { who: '나', say: '유지합니다.\n모르는 줄이 남았으면\n하나 골라 더 물어봅니다.', path: ['keep'], isSame: true },
    },
  ],
  spots: {
    input: [1110, 912, 0, 0],
    send: [1150, 941, 24, 24],
    work: [1140, 770, 0, 0],
    answer: [1120, 730, 0, 0],
    submit: [1134, 774, 40, 26],
    undo: [1078, 818, 62, 25],
    new: [1048, 8, 22, 22],
    run: [527, 8, 22, 22],
    keep: [1029, 818, 38, 25],
  },
};

/** 샘플을 프로젝트 평가 사이트에 내고, 지적을 고쳐 다시 낸다. 2027년 1월에 시험용 사이트에서 찍었고 점수와 글은 그때 AI가 쓴 것이다. */
const submit: Session = {
  title: '프로젝트 평가 사이트',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [132, 14, 1310, 42],
      step: { who: '나', say: '릴리스를 내면\n이런 페이지가 생깁니다.\n주소창의 주소를 복사합니다.', path: ['address'] },
    },
    {
      file: 'login',
      half: 'middle',
      mark: [438, 384, 594, 388],
      step: { who: '나', say: '평가 사이트를 엽니다.\n쪽지로 받은 학번과\n비밀번호를 씁니다.', path: ['address'] },
    },
    {
      file: 'filled',
      half: 'middle',
      mark: [465, 676, 541, 83],
      step: { who: '나', say: '학번과 비밀번호를 적습니다.', path: ['id', 'password'] },
    },
    {
      file: 'home',
      half: 'code',
      mark: [282, 84, 185, 46],
      step: { who: '나', say: '들어가기를 누릅니다.\n먼저 출석이 나옵니다.', path: ['enter'] },
    },
    {
      file: 'project',
      half: 'code',
      mark: [56, 704, 724, 84],
      step: { who: '나', say: '프로젝트 1차 평가를 누릅니다.\n세 번 받을 수 있습니다.', path: ['menu'] },
    },
    {
      file: 'typed',
      half: 'code',
      mark: [66, 438, 704, 85],
      step: { who: '나', say: '복사한 릴리스 주소를\n붙여 넣습니다.', path: ['input'], carry: '릴리스 주소' },
    },
    {
      file: 'running',
      half: 'code',
      mark: [54, 380, 600, 184],
      step: { who: '나', say: 'AI 평가받기를 누릅니다.\n창을 닫아도\n평가는 이어집니다.', path: ['send'] },
    },
    {
      file: 'scored',
      half: 'code',
      mark: [28, 481, 1414, 522],
      step: { who: 'AI', say: '문서 37개를 읽고\n일곱 영역을 평가했습니다.\n참고용 점수는 97.5점입니다.', path: ['steps'] },
    },
    {
      file: 'detail',
      half: 'code',
      mark: [60, 430, 1350, 390],
      step: { who: '나', say: '깎인 영역을 누릅니다.\n부족한 점과 보완하는 법을\n읽습니다.', path: ['order'] },
    },
    {
      file: 'fixed',
      half: 'code',
      mark: [70, 706, 1352, 88],
      step: { who: '나', say: '직접 확인하니 맞는 말입니다.\n문서를 고치고\nv0.1.1로 다시 릴리스합니다.', path: ['lack'] },
    },
    {
      file: 'typed-again',
      half: 'code',
      mark: [66, 438, 704, 85],
      step: { who: '나', say: '새 릴리스의 주소를\n붙여 넣습니다.', path: ['address'], carry: '새 주소' },
    },
    {
      file: 'better',
      half: 'code',
      mark: [28, 760, 1414, 239],
      step: { who: '나', say: '다시 평가를 받습니다.\n지난번에 보완할 점이\n고침으로 바뀌었습니다.', path: ['send'] },
    },
    {
      file: 'graph',
      half: 'code',
      mark: [886, 600, 520, 90],
      step: { who: '나', say: '처음 화면으로 돌아옵니다.\n마지막으로 LearnUs에도\n같은 주소를 제출합니다.', path: ['done'] },
    },
  ],
  spots: {
    input: [74, 446, 688, 69],
    send: [74, 534, 168, 67],
    address: [700, 35, 0, 0],
    id: [473, 441, 525, 69],
    password: [473, 581, 525, 69],
    enter: [473, 684, 525, 67],
    menu: [290, 87, 169, 40],
    steps: [640, 428, 0, 0],
    order: [647, 866, 179, 27],
    lack: [1330, 620, 0, 0],
    done: [1360, 800, 0, 0],
  },
};

/**
 * 오리엔테이션: 출석 사이트에서 휴대폰으로 출석하기. 화면은 assets/agent/attend에 있다.
 * 사이트 화면은 시험용으로 띄워 찍었고, 카메라 화면과 휴대폰 틀은 그린 것이다. QR은 어디로도 이어지지 않는다.
 */
const attend: Session = {
  title: '출석 사이트',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [101, 363, 891, 440],
      step: { who: '나', say: '강의실 화면에\nQR이 두 개 나옵니다.\n여기 있는 QR은 예시입니다.', path: ['qrIn'] },
    },
    {
      file: 'join',
      half: 'chat',
      mark: [1224, 650, 227, 73],
      step: { who: '나', say: '처음에는 왼쪽 QR입니다.\n휴대폰의 기본 카메라로\n비춥니다.', path: ['qrIn', 'camera'] },
    },
    {
      file: 'login',
      half: 'chat',
      mark: [1139, 372, 399, 239],
      step: { who: '나', say: '나온 주소를 누릅니다.\n로그인 화면이 열립니다.', path: ['chip'] },
    },
    {
      file: 'filled',
      half: 'chat',
      mark: [1139, 616, 399, 122],
      step: { who: '나', say: '쪽지로 받은 학번과\n비밀번호를 적습니다.\n로그인 유지는 켜 둡니다.', path: ['id', 'password', 'keep'] },
    },
    {
      file: 'joined',
      half: 'chat',
      mark: [1114, 342, 448, 160],
      step: { who: '나', say: '들어가기를 누릅니다.\n이 휴대폰에서는 학기 동안\n다시 로그인하지 않습니다.', path: ['enter'] },
    },
    {
      file: 'scan',
      half: 'chat',
      mark: [1224, 650, 227, 73],
      step: { who: '나', say: '이제 오른쪽 QR을 비춥니다.\n20초마다 바뀌므로\n화면을 보고 바로 찍습니다.', path: ['qrOn', 'camera'] },
    },
    {
      file: 'present',
      half: 'chat',
      mark: [1114, 342, 448, 204],
      step: { who: '나', say: '나온 주소를 누릅니다.\n출석이 끝났습니다.', path: ['chip'] },
    },
    {
      file: 'next',
      half: 'chat',
      mark: [1224, 650, 227, 73],
      step: { who: '나', say: '다음 수업부터는\n오른쪽 QR만 찍습니다.', path: ['qrOn', 'camera'] },
    },
    {
      file: 'again',
      half: 'chat',
      mark: [1139, 702, 399, 189],
      step: { who: '나', say: '로그인하지 않아도\n바로 출석이 됩니다.\n지금까지의 출석도 보입니다.', path: ['chip'] },
    },
  ],
  spots: {
    input: [1338, 940, 0, 0],
    send: [1338, 940, 0, 0],
    qrIn: [113, 375, 398, 398],
    qrOn: [582, 375, 398, 398],
    camera: [1338, 945, 0, 0],
    chip: [1232, 658, 211, 57],
    id: [1147, 420, 383, 61],
    password: [1147, 542, 383, 61],
    keep: [1456, 628, 0, 0],
    enter: [1147, 758, 383, 58],
  },
};

/**
 * GitHub Flow 한 바퀴. 화면은 assets/agent/round에 있다.
 * 2027년 1월에 연습용 저장소 lec-programming/flow-practice에서 실제로 했다. 터미널은 그때의 출력으로 그렸고,
 * GitHub 화면은 계정의 이름과 사진만 가렸다. release도 같다.
 */
const round: Session = {
  title: '연습용 저장소',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [23, 79, 508, 73],
      step: { who: '나', say: '고치기 전에\n브랜치부터 만듭니다.\n이름은 할 일로 짓습니다.', path: ['input'] },
    },
    {
      file: 'committed',
      half: 'code',
      mark: [23, 186, 680, 215],
      step: { who: '나', say: '파일을 고쳤습니다.\n무엇을 했는지 적어\n커밋으로 남깁니다.', path: ['prompt2'] },
    },
    {
      file: 'read',
      half: 'code',
      mark: [23, 400, 530, 144],
      step: { who: '나', say: '합치기 전에 읽습니다.\nmain과 달라진 줄만\n나옵니다.', path: ['input'] },
    },
    {
      file: 'merged',
      half: 'code',
      mark: [23, 79, 680, 465],
      step: { who: '나', say: 'main으로 돌아와\n브랜치에서 고친 것을\n합칩니다.', path: ['input'] },
    },
    {
      file: 'pushed',
      half: 'code',
      mark: [23, 578, 746, 108],
      step: { who: '나', say: 'GitHub에 올립니다.\n올리기 전까지는\n나만 볼 수 있습니다.', path: ['prompt3'] },
    },
    {
      file: 'repo',
      half: 'code',
      mark: [34, 258, 868, 146],
      step: { who: '나', say: 'GitHub에 들어왔습니다.\n방금 적은\n커밋 메시지가 보입니다.', path: ['page'] },
    },
    {
      file: 'issue',
      half: 'code',
      mark: [26, 598, 478, 46],
      step: { who: '나', say: '메시지에 closes #1을\n적었더니 1번 이슈가\n저절로 닫혔습니다.', path: ['number'] },
    },
  ],
  spots: {
    input: [960, 130, 0, 0],
    send: [960, 130, 0, 0],
    prompt2: [960, 300, 0, 0],
    prompt3: [960, 600, 0, 0],
    page: [800, 860, 0, 0],
    number: [342, 276, 22, 22],
  },
};

/** 합친 main에 태그를 붙이고 Release로 낸다. 화면은 assets/agent/release에 있다. */
const release: Session = {
  title: '연습용 저장소',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [23, 79, 1038, 180],
      step: { who: '나', say: 'main의 마지막 커밋에\n태그를 붙입니다.\ntag: v0.1.0이 보입니다.', path: ['input'] },
    },
    {
      file: 'notyet',
      half: 'code',
      mark: [252, 205, 90, 37],
      step: { who: '나', say: 'GitHub에는 아직\n0 Tags입니다.\n태그는 따로 올려야 합니다.', path: ['page'] },
    },
    {
      file: 'tagpushed',
      half: 'code',
      mark: [23, 293, 746, 108],
      step: { who: '나', say: '태그의 이름을 적어\n올립니다.', path: ['prompt2'] },
    },
    {
      file: 'tagged',
      half: 'code',
      mark: [252, 205, 80, 37],
      step: { who: '나', say: '1 Tag가 되었습니다.\n이제 태그에\n설명을 더합니다.', path: ['page'] },
    },
    {
      file: 'form',
      half: 'code',
      mark: [34, 232, 184, 35],
      step: { who: '나', say: '오른쪽의\nCreate a new release를\n누릅니다.', path: ['create'] },
    },
    {
      file: 'picker',
      half: 'code',
      mark: [42, 372, 326, 40],
      step: { who: '나', say: 'Select tag를 누르면\n방금 올린 v0.1.0이\n나옵니다.', path: ['tag'] },
    },
    {
      file: 'filled',
      half: 'code',
      mark: [26, 312, 900, 518],
      step: { who: '나', say: 'v0.1.0을 고르고\n제목과 설명을 적습니다.\n읽을 사람에게 씁니다.', path: ['pick', 'title', 'notes'] },
    },
    {
      file: 'publish',
      half: 'code',
      mark: [28, 851, 156, 46],
      step: { who: '나', say: '아래로 내려갑니다.\n한 번 더 읽어 봅니다.', path: ['notes'] },
    },
    {
      file: 'published',
      half: 'code',
      mark: [46, 208, 252, 52],
      step: { who: '나', say: 'Publish release를 누릅니다.\nv0.1.0이 나왔습니다.\n이 페이지의 주소를 냅니다.', path: ['publish'] },
    },
  ],
  spots: {
    input: [1130, 150, 0, 0],
    send: [1130, 150, 0, 0],
    prompt2: [960, 350, 0, 0],
    page: [800, 860, 0, 0],
    create: [945, 657, 128, 22],
    tag: [34, 232, 184, 35],
    pick: [42, 372, 326, 40],
    title: [400, 361, 0, 0],
    notes: [700, 690, 0, 0],
    publish: [34, 857, 144, 34],
  },
};

/** 계획의 빈 곳을 묻게 하고 답한다. 화면은 assets/agent/plan에 있다. */
const plan: Session = {
  title: '실제 codespace',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [96, 204, 400, 318],
      step: { who: '나', say: '내가 쓴 계획입니다.\n이대로 맡기면\n빈 곳을 AI가 정합니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [614, 821, 468, 158],
      step: { who: '나', say: '계획을 붙이고\n적혀 있지 않은 것을\n물어봐 달라고 합니다.', path: ['chip', 'input'], carry: 'plan.md' },
    },
    {
      file: 'first',
      half: 'chat',
      mark: [610, 567, 482, 253],
      step: { who: '나', say: '보냅니다.\n누가 쓰는지부터\n묻습니다.', path: ['send'] },
    },
    {
      file: 'answer1',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '혼자 쓴다고 답합니다.\n까닭도 함께 적습니다.', path: ['input'] },
    },
    {
      file: 'second',
      half: 'chat',
      mark: [610, 613, 482, 203],
      step: { who: '나', say: '어떤 모양으로\n만들지 묻습니다.\n보기도 줍니다.', path: ['send'] },
    },
    {
      file: 'answer2',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '기술 말고\n헷갈릴 만한 상황을\n물어봐 달라고 합니다.', path: ['input'] },
    },
    {
      file: 'third',
      half: 'chat',
      mark: [610, 620, 482, 197],
      step: { who: '나', say: '물음이 달라졌습니다.\n읽는 중인 책도\n넣는지 묻습니다.', path: ['send'] },
    },
    {
      file: 'answer3',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '다 읽은 날이 비었으면\n읽는 중이라고\n정했습니다.', path: ['input'] },
    },
    {
      file: 'fourth',
      half: 'chat',
      mark: [610, 567, 482, 253],
      step: { who: '나', say: '“올해 읽은 책”이\n무슨 뜻인지 묻습니다.\n계획에 없던 것입니다.', path: ['send'] },
    },
    {
      file: 'answer4',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '다 읽은 날로 셉니다.\n작년 책은 목록에만\n나오게 합니다.', path: ['input'] },
    },
    {
      file: 'fifth',
      half: 'chat',
      mark: [610, 591, 482, 225],
      step: { who: '나', say: '고치고 지우는 일을\n어느 화면에서 할지\n묻습니다.', path: ['send'] },
    },
    {
      file: 'answer5',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '따로 있는 화면에서\n하기로 합니다.\n뒤에서 다시 나옵니다.', path: ['input'] },
    },
    {
      file: 'written',
      half: 'chat',
      mark: [610, 491, 482, 181],
      step: { who: '나', say: '물음이 끝났습니다.\n13초 만에\n표로 정리했습니다.', path: ['send'] },
    },
    {
      file: 'read',
      half: 'code',
      mark: [96, 316, 404, 92],
      step: { who: '나', say: '열어서 읽습니다.\n로컬 스토리지는\nAI의 보기에 있던\n말입니다.', path: ['file'] },
    },
    {
      file: 'kept',
      half: 'code',
      mark: [96, 180, 404, 528],
      step: { who: '나', say: '내 생각과 같아서\n유지를 누릅니다.\n이제 내가 정한 것이\n글로 남았습니다.', path: ['keep'] },
    },
  ],
  spots: {
    input: [1000, 968, 0, 0],
    send: [1050, 998, 33, 33],
    keep: [901, 848, 50, 32],
    chip: [617, 897, 128, 28],
    file: [800, 420, 0, 0],
  },
};

/** 정한 것으로 설계 문서를 만든다. 화면은 assets/agent/design에 있다. */
const design: Session = {
  title: '실제 codespace',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [96, 180, 404, 528],
      step: { who: '나', say: '앞에서 정한 것이\ndecisions.md에\n남아 있습니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [614, 851, 468, 128],
      step: { who: '나', say: '저장할 것과 움직임을\n나누어 달라고 합니다.\n모르면 묻게 합니다.', path: ['input'] },
    },
    {
      file: 'question',
      half: 'chat',
      mark: [610, 531, 482, 123],
      step: { who: '나', say: '물음을 잘 읽습니다.\n말한 적 없는\n“저자”가 들어 있습니다.', path: ['send'] },
    },
    {
      file: 'answer',
      half: 'chat',
      mark: [614, 881, 468, 98],
      step: { who: '나', say: '저자는 빼 달라고 합니다.\n이미 정한 것은\n어디 있는지 알려 줍니다.', path: ['input'] },
    },
    {
      file: 'order',
      half: 'chat',
      mark: [610, 527, 482, 289],
      step: { who: '나', say: '목록의 차례를 묻습니다.\n이것도 정한 적이\n없습니다.', path: ['send'] },
    },
    {
      file: 'input',
      half: 'chat',
      mark: [610, 539, 482, 277],
      step: { who: '나', say: '읽는 중인 책이 먼저라고\n답했습니다.\n남은 것을 한꺼번에\n묻습니다.', path: ['input', 'send'] },
    },
    {
      file: 'input-answer',
      half: 'chat',
      mark: [614, 851, 468, 128],
      step: { who: '나', say: '제목만 꼭 적습니다.\n새로 정한 것도\ndecisions.md에\n더하게 합니다.', path: ['input'] },
    },
    {
      file: 'decided',
      half: 'code',
      mark: [96, 538, 404, 420],
      step: { who: '나', say: '정한 것이 넷 늘었습니다.\n7번과 9번의 까닭은\n내가 말한 적이 없습니다.\nAI가 지어 적었습니다.', path: ['send'] },
    },
    {
      file: 'markdown',
      half: 'chat',
      mark: [630, 432, 464, 238],
      step: { who: 'AI', say: '다 되었다고 합니다.\n그런데 파일 이름이\ndesign.md입니다.', path: ['work'] },
    },
    {
      file: 'opened',
      half: 'code',
      mark: [172, 6, 188, 36],
      step: { who: '나', say: '열어 보니 글입니다.\n“설계 문서”라고만 적고\nHTML이라고는\n하지 않았습니다.', path: ['link'] },
    },
    {
      file: 'html-asked',
      half: 'chat',
      mark: [614, 851, 468, 128],
      step: { who: '나', say: 'HTML로 다시 만들고\nmd는 지워 달라고\n합니다.', path: ['input'] },
    },
    {
      file: 'deleting',
      half: 'chat',
      mark: [622, 462, 432, 34],
      step: { who: '나', say: '파일을 지웁니다.\nAllow all이라\n묻지 않습니다.', path: ['send'] },
    },
    {
      file: 'html',
      half: 'chat',
      mark: [610, 331, 484, 313],
      step: { who: 'AI', say: '425줄짜리\ndesign.html을\n만들었습니다.', path: ['work'] },
    },
    {
      file: 'server',
      half: 'code',
      mark: [28, 754, 538, 100],
      step: { who: '나', say: '유지를 누른 뒤\n터미널에서 서버를 켭니다.\n알림이 나옵니다.', path: ['keep', 'term'] },
    },
    {
      file: 'page',
      half: 'middle',
      mark: [64, 370, 990, 320],
      step: { who: '나', say: '브라우저에서 열기를\n누릅니다.\n저장할 것이 표로 보이고\n저자는 없습니다.', path: ['open'] },
    },
    {
      file: 'overlap',
      half: 'middle',
      mark: [500, 594, 122, 136],
      step: { who: '나', say: '내려 봅니다.\n가운데 글자가 겹쳐\n읽을 수 없습니다.', path: ['page'] },
    },
    {
      file: 'fix-asked',
      half: 'chat',
      mark: [614, 909, 468, 70],
      step: { who: '나', say: '어디가 어떻게\n이상한지 적습니다.', path: ['input'] },
    },
    {
      file: 'fixed',
      half: 'chat',
      mark: [610, 481, 484, 131],
      step: { who: '나', say: '두 줄을 고쳤다고 합니다.\n말만으로는\n알 수 없습니다.', path: ['send'] },
    },
    {
      file: 'page-fixed',
      half: 'middle',
      mark: [500, 594, 122, 136],
      step: { who: '나', say: '새로고침합니다.\n이제 읽힙니다.', path: ['reload'] },
    },
  ],
  spots: {
    input: [1000, 968, 0, 0],
    send: [1050, 998, 33, 33],
    keep: [901, 848, 50, 32],
    link: [880, 452, 0, 0],
    term: [300, 960, 0, 0],
    open: [780, 1026, 156, 39],
    page: [900, 880, 0, 0],
    reload: [800, 722, 0, 0],
    work: [1000, 800, 0, 0],
  },
};

/** 설계대로 화면 모형을 만들고 눌러 본다. 화면은 assets/agent/mockup에 있다. */
const mockup: Session = {
  title: '실제 codespace',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'chat',
      mark: [610, 481, 484, 131],
      step: { who: '나', say: '설계 문서를 고쳤습니다.\n이제 화면 차례입니다.', path: ['input'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [614, 851, 468, 128],
      step: { who: '나', say: '눌러 볼 수만 있으면\n된다고 합니다.\n비었을 때와 틀렸을 때도\n부탁합니다.', path: ['keep', 'input'] },
    },
    {
      file: 'making',
      half: 'chat',
      mark: [622, 264, 432, 34],
      step: { who: '나', say: '폴더를 만들고\n모형을 쓰기\n시작합니다.', path: ['send'] },
    },
    {
      file: 'made',
      half: 'chat',
      mark: [610, 619, 486, 101],
      step: { who: 'AI', say: '“설계 문서에 없는 기능은\n포함하지 않았습니다”\n정말인지 눌러 봅니다.', path: ['work'] },
    },
    {
      file: 'list',
      half: 'middle',
      mark: [222, 414, 676, 246],
      step: { who: '나', say: '오늘은 1월 1일입니다.\n1월 15일에 읽은 책이\n있습니다.', path: ['reload'] },
    },
    {
      file: 'popup',
      half: 'middle',
      mark: [258, 276, 604, 556],
      step: { who: '나', say: '책 추가를 누르니\n팝업이 뜹니다.\n따로 있는 화면으로\n정했습니다.', path: ['add'] },
    },
    {
      file: 'no-title',
      half: 'middle',
      mark: [294, 338, 532, 60],
      step: { who: '나', say: '제목을 비우고\n저장합니다.\n까닭을 알려 줍니다.', path: ['savePop'] },
    },
    {
      file: 'tomorrow',
      half: 'middle',
      mark: [294, 338, 532, 60],
      step: { who: '나', say: '내일 날짜를 넣고\n저장합니다.\n이것도 막습니다.', path: ['date', 'savePop2'] },
    },
    {
      file: 'fix-asked',
      half: 'chat',
      mark: [614, 851, 468, 128],
      step: { who: '나', say: '정한 것과 다른\n두 곳만 적습니다.\n번호를 붙입니다.', path: ['input'] },
    },
    {
      file: 'fixed',
      half: 'chat',
      mark: [630, 392, 464, 280],
      step: { who: '나', say: '1분 13초 뒤에\n둘 다 고쳤다고\n합니다.', path: ['send'] },
    },
    {
      file: 'list-again',
      half: 'middle',
      mark: [476, 114, 168, 40],
      step: { who: '나', say: '새로고침합니다.\n작년 책만 남아\n올해는 0권입니다.', path: ['reload'] },
    },
    {
      file: 'screen',
      half: 'middle',
      mark: [200, 18, 720, 132],
      step: { who: '나', say: '책 추가를 누르니\n이번에는 화면이\n바뀝니다.', path: ['add'] },
    },
    {
      file: 'filled',
      half: 'middle',
      mark: [222, 192, 676, 160],
      step: { who: '나', say: '오늘 다 읽은 책을\n넣어 봅니다.', path: ['title'] },
    },
    {
      file: 'added',
      half: 'middle',
      mark: [476, 114, 168, 40],
      step: { who: '나', say: '저장을 누릅니다.\n올해 1권이\n되었습니다.', path: ['saveNew'] },
    },
    {
      file: 'empty',
      half: 'middle',
      mark: [440, 280, 242, 140],
      step: { who: '나', say: '책을 모두 지웁니다.\n비었을 때의 말도\n나옵니다.', path: ['del'] },
    },
    {
      file: 'files',
      half: 'code',
      mark: [10, 86, 238, 272],
      step: { who: '나', say: 'docs에 글, 설계,\n모형이 모였습니다.\n이제 커밋합니다.', path: ['page'] },
    },
  ],
  spots: {
    input: [1000, 968, 0, 0],
    send: [1050, 998, 33, 33],
    keep: [901, 848, 50, 32],
    work: [1000, 800, 0, 0],
    reload: [800, 740, 0, 0],
    add: [487, 847, 146, 50],
    savePop: [735, 746, 85, 43],
    date: [480, 568, 0, 0],
    savePop2: [735, 781, 85, 43],
    title: [560, 222, 0, 0],
    saveNew: [562, 842, 86, 43],
    del: [818, 286, 53, 31],
    page: [900, 1000, 0, 0],
  },
};

/** New repository로 저장소를 만들고 codespace에서 에이전트에게 묻는다. 화면은 assets/agent/repo에 있다. */
const repo: Session = {
  title: 'GitHub와 codespace',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [270, 126, 262, 40],
      step: { who: '나', say: 'GitHub 오른쪽 위의\n+ 단추에서\nNew repository를 눌렀습니다.', path: ['input'] },
    },
    {
      file: 'named',
      half: 'code',
      mark: [312, 272, 746, 222],
      step: { who: '나', say: '이름과 설명을 적습니다.\n이름은 영어 소문자와\n붙임표로 짓습니다.', path: ['name', 'about'] },
    },
    {
      file: 'menu',
      half: 'code',
      mark: [689, 612, 346, 168],
      step: { who: '나', say: '처음에는 Private입니다.\n눌러서 고르는 곳을\n엽니다.', path: ['visibility'] },
    },
    {
      file: 'public',
      half: 'code',
      mark: [900, 568, 152, 220],
      step: { who: '나', say: 'Public을 고르고\nAdd README를 켭니다.', path: ['public', 'readme'] },
    },
    {
      file: 'create',
      half: 'code',
      mark: [895, 689, 160, 42],
      step: { who: '나', say: '아래로 내려가\n한 번 더 읽어 봅니다.', path: ['input'] },
    },
    {
      file: 'made',
      half: 'code',
      mark: [20, 158, 320, 46],
      step: { who: '나', say: 'Create repository를\n누릅니다.\n저장소가 생겼습니다.', path: ['create'] },
    },
    {
      file: 'cloud',
      half: 'code',
      mark: [620, 630, 230, 48],
      step: { who: '나', say: 'Code를 누르고\nCloud를 고릅니다.\nCodespaces가 보입니다.', path: ['code'] },
    },
    {
      file: 'opened',
      half: 'middle',
      step: { who: '나', say: '그 아래 단추를 누르고\n기다립니다. 탐색기, 터미널,\n채팅이 열립니다.', path: ['codespace'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [826, 712, 476, 104],
      step: { who: '나', say: '채팅에 물어봅니다.\n아무것도 바꾸지 말라고\n함께 적습니다.', path: ['chat'] },
    },
    {
      file: 'answer',
      half: 'chat',
      mark: [832, 212, 472, 440],
      step: { who: '나', say: '보냅니다.\nREADME 하나뿐이고\n코드는 아직 없다고 합니다.', path: ['send'] },
    },
  ],
  spots: {
    input: [1180, 560, 0, 0],
    send: [1262, 778, 30, 30],
    name: [960, 320, 0, 0],
    about: [960, 447, 0, 0],
    visibility: [908, 577, 124, 36],
    public: [850, 641, 0, 0],
    readme: [981, 757, 52, 27],
    create: [899, 693, 152, 34],
    code: [803, 259, 146, 42],
    codespace: [626, 635, 218, 37],
    chat: [1180, 745, 0, 0],
  },
};

/** 규칙 파일이 없을 때와 있을 때의 답을 견준다. 화면은 assets/agent/rules에 있다. */
const rules: Session = {
  title: '실제 codespace',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'chat',
      mark: [842, 260, 412, 396],
      step: { who: '나', say: '규칙 파일이 없을 때\n물었습니다. 정한 적 없는\n그럴듯한 규칙을 댑니다.', path: ['input'] },
    },
    {
      file: 'file',
      half: 'middle',
      mark: [340, 186, 400, 170],
      step: { who: '나', say: '저장소 맨 위에\nAGENTS.md를 만들고\n다섯 줄을 적습니다.', path: ['page'] },
    },
    {
      file: 'asked',
      half: 'chat',
      mark: [842, 765, 408, 118],
      step: { who: '나', say: '새 채팅을 엽니다.\n같은 말을 그대로\n물어봅니다.', path: ['plus', 'input'] },
    },
    {
      file: 'answer',
      half: 'chat',
      mark: [842, 254, 412, 420],
      step: { who: '나', say: '내가 적은 다섯 줄이\n나왔습니다. 펼치면\nAGENTS.md를 읽은 것도\n보입니다.', path: ['send', 'steps'] },
    },
  ],
  spots: {
    input: [1200, 822, 0, 0],
    send: [1217, 850, 26, 26],
    page: [700, 430, 0, 0],
    plus: [1122, 51, 18, 18],
    steps: [1170, 322, 0, 0],
  },
};

/** 이슈를 만든다. 화면은 assets/agent/issue에 있다. */
const issue: Session = {
  title: 'GitHub',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [98, 448, 876, 232],
      step: { who: '나', say: 'Issues에서 New issue를\n눌렀습니다. 지금,\n바라는 것, 확인할 것을\n적습니다.', path: ['input'] },
    },
    {
      file: 'made',
      half: 'code',
      mark: [34, 178, 720, 56],
      step: { who: '나', say: 'Create를 누릅니다.\n번호 1이 붙었습니다.\n커밋에 closes #1로\n적을 번호입니다.', path: ['create'] },
    },
  ],
  spots: {
    input: [760, 740, 0, 0],
    send: [760, 740, 0, 0],
    create: [832, 896, 152, 42],
  },
};

/** 이슈 하나를 main에 합치기까지 가져간다. 화면은 assets/agent/limit에 있다. */
const limit: Session = {
  title: 'GitHub와 codespace',
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [98, 640, 400, 32],
      step: { who: '나', say: '이슈를 적습니다.\n이번에는 경계인\n다섯 번째도 넣습니다.', path: ['issue'] },
    },
    {
      file: 'made',
      half: 'code',
      mark: [34, 178, 720, 56],
      step: { who: '나', say: 'Create를 누릅니다.\n1번 이슈가\n생겼습니다.', path: ['create'], isSame: true },
    },
    {
      file: 'plan',
      half: 'chat',
      mark: [842, 741, 408, 142],
      step: { who: '나', say: '브랜치 add-limit을\n만들고 새 채팅을 엽니다.\n계획만 부탁합니다.', path: ['terminal', 'input'] },
    },
    {
      file: 'planned',
      half: 'chat',
      mark: [842, 272, 412, 438],
      step: { who: '나', say: '보냅니다. 고칠 곳과\n확인할 것을 말합니다.\n줄 번호는 7이 아니라\n8입니다.', path: ['send'], isSame: true },
    },
    {
      file: 'edited',
      half: 'middle',
      mark: [390, 249, 356, 42],
      step: { who: '나', say: '계획이 맞아서 맡깁니다.\n고친 뒤에 빌드해도\n되는지 묻습니다.', path: ['input', 'send'] },
    },
    {
      file: 'test',
      half: 'chat',
      mark: [842, 598, 408, 124],
      step: { who: '나', say: '명령을 읽고\n하나씩 허락합니다.\n마지막이 경계입니다.', path: ['allow'] },
    },
    {
      file: 'done',
      half: 'chat',
      mark: [842, 422, 412, 212],
      step: { who: '나', say: '허락합니다.\n모두 통과했다고 합니다.\n아직은 말뿐입니다.', path: ['allow'] },
    },
    {
      file: 'diff',
      half: 'middle',
      mark: [390, 191, 356, 388],
      step: { who: '나', say: '바뀐 줄을 읽습니다.\n맞혔는지를\n바로 묻고 있습니다.', path: ['code'] },
    },
    {
      file: 'edge',
      half: 'middle',
      mark: [320, 628, 304, 188],
      step: { who: '나', say: '유지를 누르고\n경계를 직접 넣습니다.\n다섯 번째에 맞혔습니다.', path: ['keep', 'terminal'] },
    },
    {
      file: 'commit',
      half: 'middle',
      mark: [320, 628, 492, 156],
      step: { who: '나', say: '부탁하지 않은 파일\nguess가 있습니다.\n지우고 guess.c만\n커밋합니다.', path: ['terminal'] },
    },
    {
      file: 'push',
      half: 'middle',
      mark: [320, 628, 492, 252],
      step: { who: '나', say: 'main으로 돌아와\n합치고 올립니다.\n머지는 내가 합니다.', path: ['terminal'] },
    },
    {
      file: 'closed',
      half: 'code',
      mark: [36, 838, 552, 50],
      step: { who: '나', say: 'closes #1을 적어서\n이슈가 저절로\n닫혔습니다.', path: ['input'] },
    },
  ],
  spots: {
    input: [1200, 822, 0, 0],
    send: [1217, 850, 26, 26],
    issue: [760, 740, 0, 0],
    create: [832, 896, 152, 42],
    terminal: [700, 860, 0, 0],
    allow: [852, 692, 84, 25],
    code: [770, 380, 0, 0],
    keep: [1101, 734, 38, 25],
  },
};

/** reading-log를 README대로 윈도우에서 켜 보고, 빠진 말을 채운다. 화면은 assets/agent/friend에 있다. */
const friend: Session = {
  title: 'GitHub와 Windows',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'middle',
      mark: [440, 596, 640, 126],
      step: { who: '나', say: '처음 온 사람이 되어\nREADME를 엽니다.\nWindows는 두 줄입니다.', path: ['input'] },
    },
    {
      file: 'wait',
      half: 'middle',
      step: { who: '나', say: '.exe를 받아\n두 번 눌렀습니다.\n10초가 지나도 조용합니다.', path: ['desk'] },
    },
    {
      file: 'late',
      half: 'code',
      step: { who: '나', say: '20초쯤 지나 떴습니다.\n고장이 아니라\n느린 것이었습니다.', path: ['desk'] },
    },
    {
      file: 'report',
      half: 'code',
      mark: [20, 358, 1122, 252],
      step: { who: '나', say: '이슈로 남깁니다.\n한 것, 나온 것,\n바라는 것을 적습니다.', path: ['input'] },
    },
    {
      file: 'diff',
      half: 'code',
      mark: [22, 384, 740, 36],
      step: { who: '나', say: '만든 사람이 고칩니다.\n기다리라는 말을\n한 줄 넣었습니다.', path: ['terminal'] },
    },
    {
      file: 'merge',
      half: 'code',
      mark: [22, 77, 890, 37],
      step: { who: '나', say: '커밋하고 main에\n합쳐 올립니다.\ncloses #6도 적습니다.', path: ['terminal'] },
    },
    {
      file: 'again',
      half: 'middle',
      mark: [440, 596, 640, 158],
      step: { who: '나', say: 'README를 다시 봅니다.\n이제 처음 온 사람도\n기다릴 줄 압니다.', path: ['input'] },
    },
    {
      file: 'closed',
      half: 'code',
      mark: [26, 622, 484, 56],
      step: { who: '나', say: '이슈도 닫혔습니다.\n남의 컴퓨터에서 되어야\n된 것입니다.', path: ['input'] },
    },
  ],
  spots: {
    input: [1110, 850, 0, 0],
    send: [1110, 850, 0, 0],
    desk: [700, 560, 0, 0],
    terminal: [1100, 850, 0, 0],
  },
};

/** 완성한 reading-log v1.0.1. Mac에서 켠 창을 찍었다. v1.0.2도 화면은 같다. 날짜는 2027년 5월 17일로 맞췄다. 화면은 assets/agent/app에 있다. */
const app: Session = {
  title: '독서 기록',
  isUncounted: true,
  frames: [
    {
      file: 'start',
      half: 'code',
      mark: [22, 610, 306, 256],
      step: { who: '나', say: '올해 3권 읽었습니다.\n읽던 “노인과 바다”를\n오늘 다 읽었습니다.', path: ['input'] },
    },
    {
      file: 'book',
      half: 'middle',
      mark: [382, 145, 949, 205],
      step: { who: '나', say: '책을 누릅니다.\n적어 둔 것이\n모두 나옵니다.', path: ['first'] },
    },
    {
      file: 'today',
      half: 'chat',
      mark: [822, 315, 474, 59],
      step: { who: '나', say: '다 읽었습니다를\n누릅니다. 오늘 날짜가\n채워져 있습니다.', path: ['finish'] },
    },
    {
      file: 'typed',
      half: 'middle',
      mark: [386, 392, 924, 238],
      step: { who: '나', say: '별점을 고르고\n한 줄 느낌을 적습니다.', path: ['star', 'note'] },
    },
    {
      file: 'saved',
      half: 'middle',
      mark: [382, 145, 949, 218],
      step: { who: '나', say: '저장을 누릅니다.\n고친 책이\n바로 보입니다.', path: ['save'] },
    },
    {
      file: 'four',
      half: 'code',
      mark: [22, 610, 306, 256],
      step: { who: '나', say: '목록으로 갑니다.\n맨 앞에 꽂혔고\n올해 4권이 됐습니다.', path: ['back'] },
    },
    {
      file: 'blank',
      half: 'middle',
      step: { who: '나', say: '새 책을 넣습니다.\n왼쪽에는 꽂힐 표지가\n미리 보입니다.', path: ['add'] },
    },
    {
      file: 'wrong',
      half: 'middle',
      mark: [390, 186, 916, 108],
      step: { who: '나', say: '제목을 비우고\n저장해 봅니다.\n까닭을 알려 줍니다.', path: ['save'] },
    },
    {
      file: 'momo',
      half: 'code',
      mark: [57, 333, 235, 353],
      step: { who: '나', say: '제목과 지은이를\n적습니다. 적는 대로\n표지가 바뀝니다.', path: ['title', 'author'] },
    },
    {
      file: 'shelf',
      half: 'code',
      mark: [392, 115, 183, 290],
      step: { who: '나', say: '저장합니다.\n아직 읽는 중이라\n올해는 그대로 4권입니다.', path: ['save'] },
    },
    {
      file: 'again',
      half: 'code',
      mark: [392, 115, 183, 290],
      step: { who: '나', say: '창을 닫고\n다시 켭니다. 넣은 책이\n그대로 있습니다.', path: ['close'] },
    },
  ],
  spots: {
    input: [700, 250, 0, 0],
    send: [700, 250, 0, 0],
    first: [400, 123, 167, 251],
    finish: [400, 378, 174, 59],
    star: [597, 437, 49, 55],
    note: [400, 557, 896, 59],
    save: [400, 649, 97, 59],
    back: [39, 78, 92, 33],
    add: [39, 882, 272, 59],
    title: [400, 192, 896, 59],
    author: [400, 335, 395, 59],
    close: [20, 23, 0, 0],
  },
};

export const sessions = { steps, build, pieces, explain, add, submit, attend, round, release, plan, design, mockup, repo, rules, issue, limit, friend, app };
