// @ts-check
/**
 * `[[용어]]` 위키링크의 중앙 용어집. 본문에서 `[[compiler]]`나
 * `[[compiler|컴파일러]]`처럼 쓰면 빌드 때 해당 항목으로 링크된다. 등록하지
 * 않은 용어를 쓰면 빌드가 실패한다(의도된 동작). 항목 형태:
 *  - { label, def }               정의만 있는 용어 (용어집 페이지에 표시)
 *  - { label, course: '<slug>' }  강의 문서로 연결
 *  - { label, article: '<slug>' } 글로 연결
 *  - { label, href }              외부 링크
 *
 * label에는 ko와 en을 모두 적는다. 테마가 두 이름을 모두 색인한다.
 *
 * 주제 자료를 만들면서 필요한 용어를 그때그때 추가한다.
 */
export const glossary = {
  'source-code': {
    label: { ko: '소스 코드', en: 'Source code' },
    def: { ko: '사람이 읽고 쓰는 프로그램의 글. C에서는 확장자가 `.c`인 파일에 쓴다.' },
  },
  compiler: {
    label: { ko: '컴파일러', en: 'Compiler' },
    def: {
      ko: '소스 코드 전체를 읽고 기계가 실행할 수 있는 파일로 바꾸는 프로그램. 이 수업에서는 gcc를 쓴다.',
    },
  },
  interpreter: {
    label: { ko: '인터프리터', en: 'Interpreter' },
    def: {
      ko: '실행 파일을 따로 만들지 않고, 소스 코드를 읽어 가며 바로 실행하는 프로그램. Python이 대표적이다.',
    },
  },
  electron: {
    label: { ko: 'Electron', en: 'Electron' },
    def: {
      ko: 'HTML, CSS, JavaScript로 그린 화면을 컴퓨터 프로그램으로 만들어 주는 도구. 브라우저가 함께 들어 있어 Windows와 Mac에서 같은 코드로 켠다.',
    },
  },
  executable: {
    label: { ko: '실행 파일', en: 'Executable' },
    def: {
      ko: '컴파일러가 만든, 컴퓨터가 바로 실행할 수 있는 파일. 이 수업에서는 이름을 `.out`으로 끝낸다.',
    },
  },
  function: {
    label: { ko: '함수', en: 'Function' },
    def: {
      ko: '이름을 붙여 둔 명령의 묶음. 이름을 불러 실행한다. C 프로그램은 `main` 함수에서 시작한다.',
    },
  },
  'header-file': {
    label: { ko: '헤더 파일', en: 'Header file' },
    def: {
      ko: '다른 곳에 만들어 둔 함수를 쓰려고 불러오는 파일. 확장자는 `.h`이고 `#include`로 불러온다.',
    },
  },
  statement: {
    label: { ko: '문장', en: 'Statement' },
    def: { ko: '프로그램에 시키는 일 하나. C에서는 끝에 세미콜론(`;`)을 붙인다.' },
  },
  comment: {
    label: { ko: '주석', en: 'Comment' },
    def: { ko: '사람이 읽으라고 코드에 적어 둔 설명. 컴파일러는 건너뛴다.' },
  },
  variable: {
    label: { ko: '변수', en: 'Variable' },
    def: { ko: '값을 담아 두고 이름으로 꺼내 쓰는 자리. 담긴 값은 바꿀 수 있다.' },
  },
  'data-type': {
    label: { ko: '데이터 타입', en: 'Data type' },
    def: { ko: '변수에 어떤 종류의 값을 담을지 정하는 이름. `int`, `double`, `char` 등이 있다.' },
  },
  initialization: {
    label: { ko: '초기화', en: 'Initialization' },
    def: { ko: '변수를 만들면서 첫 값을 넣는 것' },
  },
  assignment: {
    label: { ko: '대입', en: 'Assignment' },
    def: { ko: '`=`의 오른쪽을 계산해 왼쪽 변수에 넣는 것. 수학의 "같다"와 다르다.' },
  },
  'format-specifier': {
    label: { ko: '변환 지정자', en: 'Format specifier' },
    def: {
      ko: '`printf`와 `scanf`에서 값의 종류와 모양을 정하는 표시. `%d`, `%f`, `%c`처럼 `%`로 시작한다.',
    },
  },
  'escape-sequence': {
    label: { ko: '이스케이프 문자', en: 'Escape sequence' },
    def: {
      ko: '그대로 칠 수 없는 글자를 역슬래시로 시작해 적은 것. `\\n`은 줄 바꿈, `\\t`는 탭이다.',
    },
  },
  expression: {
    label: { ko: '표현식', en: 'Expression' },
    def: { ko: '계산하면 값 하나가 되는 것. `3`, `age`, `age + 3`이 모두 표현식이다.' },
  },
  operator: {
    label: { ko: '연산자', en: 'Operator' },
    def: { ko: '계산을 시키는 기호. `+`, `-`, `*`, `/`, `%`, `=` 등이 있다.' },
  },
  precedence: {
    label: { ko: '연산자 우선순위', en: 'Operator precedence' },
    def: { ko: '한 식에 연산자가 여럿일 때 무엇을 먼저 계산할지 정한 순서. 괄호가 가장 먼저다.' },
  },
  condition: {
    label: { ko: '조건', en: 'Condition' },
    def: { ko: '참인지 거짓인지 묻는 표현식. C에서는 0이면 거짓이고, 0이 아니면 참이다.' },
  },
  block: {
    label: { ko: '블록', en: 'Block' },
    def: { ko: '중괄호 `{`와 `}`로 묶은 문장들. 안에서 만든 변수는 그 안에서만 쓸 수 있다.' },
  },
  loop: {
    label: { ko: '루프', en: 'Loop' },
    def: { ko: '같은 일을 되풀이하는 문장. C에는 `while`, `do`, `for`가 있다. 반복문이라고도 한다.' },
  },
  'infinite-loop': {
    label: { ko: '무한 루프', en: 'Infinite loop' },
    def: { ko: '조건이 언제나 참이라 끝나지 않는 루프. 터미널에서 `Ctrl + C`를 눌러 멈춘다.' },
  },
  byte: {
    label: { ko: '바이트', en: 'Byte' },
    def: { ko: '메모리의 크기를 재는 단위. 0이나 1을 담는 비트 8개가 모인 것이다. `int`는 4바이트다.' },
  },
  overflow: {
    label: { ko: '오버플로', en: 'Overflow' },
    def: { ko: '타입이 담을 수 있는 범위를 넘는 것. `int`가 넘치면 어떤 값이 나올지 정해져 있지 않다.' },
  },
  'floating-point': {
    label: { ko: '부동소수점', en: 'Floating point' },
    def: { ko: 'CPU가 실수를 다루는 방식. 칸이 정해져 있어 가장 가까운 수로 담으므로, 적은 값과 조금 다를 수 있다.' },
  },
  ascii: {
    label: { ko: '아스키 코드', en: 'ASCII' },
    def: { ko: '글자마다 붙인 번호. `A`는 65, `a`는 97, `0`은 48이다.' },
  },
  'type-conversion': {
    label: { ko: '형 변환', en: 'Type conversion' },
    def: { ko: '값의 타입을 바꾸는 것. 계산하거나 대입할 때 저절로 일어나기도 하고, 직접 시키기도 한다.' },
  },
  cast: {
    label: { ko: '캐스트', en: 'Cast' },
    def: { ko: '값 앞에 `(double)`처럼 타입을 적어 직접 바꾸는 것' },
  },
  array: {
    label: { ko: '배열', en: 'Array' },
    def: { ko: '타입이 같은 값을 여러 개 나란히 담는 자리. 이름 하나에 번호를 붙여 쓴다.' },
  },
  element: {
    label: { ko: '원소', en: 'Element' },
    def: { ko: '배열의 칸 하나에 담긴 값' },
  },
  index: {
    label: { ko: '인덱스', en: 'Index' },
    def: { ko: '배열에서 몇 번째 칸인지 가리키는 번호. 0부터 시작한다.' },
  },
  'linear-search': {
    label: { ko: '선형 탐색', en: 'Linear search' },
    def: { ko: '앞에서부터 하나씩 견주며 찾는 방법' },
  },
  '2d-array': {
    label: { ko: '2차원 배열', en: 'Two-dimensional array' },
    def: { ko: '행과 열로 된 배열. `grid[1][2]`는 1번 행의 2번 열이다.' },
  },
  call: {
    label: { ko: '호출', en: 'Call' },
    def: { ko: '이름을 불러 함수를 실행하는 것. 함수가 끝나면 부른 자리로 돌아온다.' },
  },
  parameter: {
    label: { ko: '매개변수', en: 'Parameter' },
    def: { ko: '함수가 값을 받는 변수. 함수를 부를 때마다 새로 만들어진다.' },
  },
  argument: {
    label: { ko: '인수', en: 'Argument' },
    def: { ko: '함수를 부를 때 넣어 주는 값. 매개변수에 차례대로 들어간다.' },
  },
  'return-value': {
    label: { ko: '반환값', en: 'Return value' },
    def: { ko: '함수가 `return`으로 돌려주는 값. 부른 자리에 들어간다.' },
  },
  declaration: {
    label: { ko: '선언', en: 'Declaration' },
    def: { ko: '함수의 이름, 매개변수, 반환 타입을 먼저 알리는 줄. 본문 대신 세미콜론을 쓴다.' },
  },
  'local-variable': {
    label: { ko: '지역 변수', en: 'Local variable' },
    def: { ko: '함수 안에서 만든 변수. 그 함수 안에서만 쓰고, 함수가 끝나면 사라진다.' },
  },
  scope: {
    label: { ko: '범위', en: 'Scope' },
    def: { ko: '변수를 쓸 수 있는 곳. 만든 줄부터 그 변수를 둘러싼 중괄호가 닫힐 때까지다.' },
  },
  debugger: {
    label: { ko: '디버거', en: 'Debugger' },
    def: { ko: '프로그램을 한 줄씩 실행하며 변수의 값을 보여 주는 도구. 이 수업에서는 gdb를 쓰고 `F5`로 시작한다.' },
  },
  breakpoint: {
    label: { ko: '중단점', en: 'Breakpoint' },
    def: { ko: '실행하다가 멈출 줄에 해 두는 표시. 줄 번호 왼쪽에 빨간 점으로 보인다.' },
  },
  'call-stack': {
    label: { ko: '호출 스택', en: 'Call stack' },
    def: { ko: '지금 실행 중인 함수와 그 함수를 부르고 기다리는 함수들의 목록. 맨 위가 실행 중인 함수다.' },
  },
  memory: {
    label: { ko: '메모리', en: 'Memory' },
    def: { ko: '프로그램이 실행되는 동안 변수와 배열을 담아 두는 곳. 바이트마다 주소가 있다.' },
  },
  address: {
    label: { ko: '주소', en: 'Address' },
    def: { ko: '변수가 메모리의 어디에 있는지 나타내는 번호. `&`를 붙여 구하고 `%p`로 출력한다.' },
  },
  pointer: {
    label: { ko: '포인터', en: 'Pointer' },
    def: { ko: '주소를 담는 변수. `int* p = &age;`처럼 만들고, `*p`로 가리키는 곳의 값을 읽거나 바꾼다.' },
  },
  'null-pointer': {
    label: { ko: '널 포인터', en: 'Null pointer' },
    def: { ko: '아무 데도 가리키지 않는 포인터. `NULL`을 넣어 만든다. 따라가면 프로그램이 강제로 끝난다.' },
  },
  'segmentation-fault': {
    label: { ko: '세그멘테이션 오류', en: 'Segmentation fault' },
    def: { ko: '쓸 수 없는 주소를 읽거나 쓰려고 해서 프로그램이 강제로 끝나는 것.' },
  },
  string: {
    label: { ko: '문자열', en: 'String' },
    def: { ko: '글자를 늘어놓고 끝에 널 문자 `\\0`을 둔 `char` 배열. 큰따옴표로 쓰고 `%s`로 출력한다.' },
  },
  'null-character': {
    label: { ko: '널 문자', en: 'Null character' },
    def: { ko: '문자열의 끝을 알리는 글자 `\\0`. 아스키 코드는 0이고 화면에 나오지 않는다.' },
  },
  struct: {
    label: { ko: '구조체', en: 'Structure' },
    def: { ko: '함께 다니는 값을 하나로 묶은 타입. `typedef struct { … } Monster;`처럼 어떤 칸이 있는지 정하고, 변수를 만들어 쓴다.' },
  },
  member: {
    label: { ko: '멤버', en: 'Member' },
    def: { ko: '구조체를 이루는 칸 하나. `slime.hp`처럼 점으로 고르고, 포인터에서는 `p->hp`로 고른다.' },
  },
  'dynamic-memory': {
    label: { ko: '동적 메모리', en: 'Dynamic memory' },
    def: { ko: '실행하는 동안 크기를 정해 빌리는 메모리. `malloc`으로 빌리고 `free`로 돌려준다. 함수가 끝나도 남아 있다.' },
  },
  'memory-leak': {
    label: { ko: '메모리 누수', en: 'Memory leak' },
    def: { ko: '빌린 메모리의 주소를 잃어버려 돌려줄 수 없게 된 것. 오래 도는 프로그램에서는 쓸 수 있는 메모리가 점점 줄어든다.' },
  },
  'linked-list': {
    label: { ko: '연결 리스트', en: 'Linked list' },
    def: { ko: '값과 다음 노드의 주소를 가진 노드를 이은 것. 첫 노드에서 시작해 `next`를 따라가고, `NULL`을 만나면 끝난다.' },
  },
  node: {
    label: { ko: '노드', en: 'Node' },
    def: { ko: '연결 리스트를 이루는 하나. 값과 다음 노드의 주소를 묶은 구조체로 만든다.' },
  },
  repository: {
    label: { ko: '저장소', en: 'Repository' },
    def: { ko: '프로젝트의 파일과 고친 기록을 함께 담아 두는 곳. GitHub에 두면 어디서나 열 수 있다.' },
  },
  codespace: {
    label: { ko: 'codespace', en: 'Codespace' },
    def: { ko: 'GitHub가 빌려주는 컴퓨터에서 저장소를 여는 작업 공간. 브라우저만 있으면 코드를 고치고 실행할 수 있다.' },
  },
  commit: {
    label: { ko: '커밋', en: 'Commit' },
    def: { ko: '파일의 지금 모습을 설명과 함께 기록으로 남기는 일, 또는 그 기록 하나. 나중에 그 모습으로 돌아갈 수 있다.' },
  },
  branch: {
    label: { ko: '브랜치', en: 'Branch' },
    def: { ko: '원래 줄기를 건드리지 않고 따로 고쳐 보는 갈래. 마음에 들면 합치고, 아니면 버린다.' },
  },
  push: {
    label: { ko: 'push', en: 'Push' },
    def: { ko: '내 컴퓨터나 codespace에 남긴 커밋을 GitHub에 올리는 일' },
  },
  'pull-request': {
    label: { ko: 'PR', en: 'Pull request' },
    def: { ko: '브랜치에서 고친 것을 합쳐 달라고 올리는 글. 바뀐 줄을 모아 보고 의견을 남길 수 있다.' },
  },
  merge: {
    label: { ko: '머지', en: 'Merge' },
    def: { ko: '브랜치에서 고친 것을 다른 브랜치에 합치는 일. 보통 `main`에 합친다.' },
  },
  issue: {
    label: { ko: '이슈', en: 'Issue' },
    def: { ko: '할 일이나 고칠 문제를 저장소에 적어 두는 글. 번호가 붙고, 끝나면 닫는다.' },
  },
  diff: {
    label: { ko: 'diff', en: 'Diff' },
    def: { ko: '고치기 전과 뒤를 견주어 더한 줄과 지운 줄만 보여 주는 것' },
  },
  tag: {
    label: { ko: '태그', en: 'Tag' },
    def: { ko: '커밋 하나에 붙이는 이름표. `v0.1.0`처럼 버전 번호를 적는다.' },
  },
  release: {
    label: { ko: '릴리스', en: 'Release' },
    def: { ko: '태그에 설명과 내려받을 파일을 붙여 내놓은 것. 다른 사람은 이것을 받아 쓴다.' },
  },
  readme: {
    label: { ko: 'README', en: 'README' },
    def: { ko: '저장소를 처음 연 사람이 가장 먼저 보는 설명서. 무엇을 하는 프로그램이고 어떻게 실행하는지 적는다.' },
  },
  'api-key': {
    label: { ko: 'API 키', en: 'API key' },
    def: { ko: '다른 서비스를 쓸 때 내가 누구인지 알리는 긴 글자. 비밀번호와 같아서 저장소에 올리지 않는다.' },
  },
  agent: {
    label: { ko: '에이전트', en: 'AI agent' },
    def: { ko: '맡긴 일을 끝낼 때까지 파일을 읽고, 고치고, 명령을 실행하는 AI 프로그램' },
  },
  'shared-agent': {
    label: { ko: '공유 에이전트', en: 'Shared agent' },
    def: { ko: '한 사람이 아니라 팀이 함께 쓰는 에이전트. 팀이 나눈 말을 함께 알고, 팀원 누구나 이어서 시킬 수 있다. multiplayer agent라고도 한다.' },
  },
  'language-model': {
    label: { ko: '언어 모델', en: 'Language model' },
    def: { ko: '지금까지의 글을 보고 다음에 올 말을 골라 이어 붙이는 프로그램. Copilot, ChatGPT, Gemini 같은 AI의 바탕이다.' },
  },
  context: {
    label: { ko: '컨텍스트', en: 'Context' },
    def: { ko: '언어 모델이 답을 만들 때 한 번에 보는 글 전체. 한도가 있어서 길어지면 앞의 것이 요약되거나 빠진다.' },
  },
  token: {
    label: { ko: '토큰', en: 'Token' },
    def: { ko: '언어 모델이 글을 읽고 쓸 때 자르는 조각. 낱말 하나가 한 조각이기도 하고 여러 조각으로 나뉘기도 한다. 컨텍스트의 크기와 쓴 양을 토큰으로 센다.' },
  },
  skill: {
    label: { ko: '스킬', en: 'Skill' },
    def: { ko: 'AI가 필요할 때 꺼내 읽는 작업 설명서. 일하는 방법을 적은 SKILL.md와 함께 쓸 프로그램, 자료를 폴더 하나에 담는다.' },
  },
  mcp: {
    label: { ko: 'MCP', en: 'Model Context Protocol' },
    def: { ko: 'AI 앱을 바깥의 서비스와 자료에 잇는 공개 규격. 규격에 맞춰 만든 MCP 서버를 이으면 그 서비스의 도구를 쓸 수 있다.' },
  },
  'prompt-injection': {
    label: { ko: '프롬프트 인젝션', en: 'Prompt injection' },
    def: { ko: '웹 페이지나 파일에 숨겨 둔 말로 AI에게 엉뚱한 일을 시키는 공격' },
  },
};
