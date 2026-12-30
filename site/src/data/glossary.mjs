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
};
