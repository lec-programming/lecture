import type { SectionKey } from 'stack-site-builder';

/**
 * 사이트 정체성. 테마가 `@aas-data/site` alias로 읽어 간다.
 * UI 문자열 오버라이드 키는 테마의 src/i18n/ui.ts와 같다.
 */
export const site = {
  name: { ko: '고급프로그래밍' },
  /** 이 사이트의 소스 저장소 */
  repoUrl: 'https://github.com/lec-programming/lecture',
  /** 빌드 시 GitHub API 호출에 쓰는 User-Agent */
  buildUserAgent: 'lec-programming-site',
  repoNav: true,
  /** 첫 항목이 기본 로케일이며 astro.config의 `i18n.defaultLocale`과 같아야 한다. */
  locales: [{ code: 'ko', label: '한국어', dateLocale: 'ko-KR' }] as {
    code: string;
    label: string;
    dateLocale?: string;
  }[],
  /**
   * 섹션 구성: 강의, 슬라이드, 글, 용어집, 소개를 쓴다.
   * - courses는 opt-in이라 명시적으로 켠다.
   * - concepts는 쓰지 않는다. 개념 설명은 강의 문서 안에 두고 짧은 정의는
   *   용어집이 맡는다.
   * - samples는 쓰지 않는다. 실행되는 코드는 programming-code 저장소에 있다.
   */
  sections: {
    courses: true,
    concepts: false,
    samples: false,
  } satisfies Partial<Record<SectionKey, boolean>>,
  /** 카드형 홈. 내부 href는 base 없이 쓴다. */
  home: {
    template: 'cards' as const,
    hero: {
      title: { ko: '고급프로그래밍' },
      subtitle: {
        ko: '처음 배우는 C언어, 그리고 AI 에이전트와 함께 만드는 내 프로그램<br>브라우저만 있으면 바로 시작합니다',
      },
    },
    cardsTitle: { ko: '바로가기' },
    cards: [
      {
        href: '/course/',
        name: { ko: '강의' },
        description: { ko: '주제별 강의 문서<br>첫 프로그램부터 포인터, 연결 리스트까지' },
        tags: ['C'],
      },
      {
        href: '/course/category/labs/',
        name: { ko: 'AI 에이전트와 프로젝트 실습' },
        description: { ko: 'AI에게 일을 맡기고 확인하는 방법<br>설계부터 GitHub에 공개하기까지' },
        tags: ['AI 에이전트', 'GitHub'],
      },
      {
        href: '/slides/',
        name: { ko: '슬라이드' },
        description: { ko: '수업에서 쓰는 발표 자료<br>브라우저에서 바로 넘겨 봅니다.' },
        tags: ['Slides'],
      },
      {
        href: '/article/setup-guide/',
        name: { ko: '실습 환경 준비' },
        description: { ko: 'GitHub 계정 만들기부터<br>Codespaces에서 첫 프로그램 실행까지' },
        tags: ['Codespaces', 'GitHub'],
      },
      {
        href: '/article/demos/',
        name: { ko: '눌러 보는 데모' },
        description: { ko: '물음을 고르고 단추를 눌러 보는 그림<br>사물함, 자판기, 전등으로 다시 봅니다' },
        tags: ['복습'],
      },
      {
        href: '/article/compiler-messages/',
        name: { ko: '컴파일러 메시지 사전' },
        description: { ko: '영어로 나온 오류를 붙여 넣으면<br>뜻과 고치는 법을 찾아 줍니다' },
        tags: ['오류', '디버깅'],
      },
    ],
    cta: {
      title: { ko: '예제 코드는 별도 저장소에 있습니다' },
      description: {
        ko: '수업에서 본 C 프로그램을 직접 실행하고 고쳐 봅니다.<br>Codespaces로 열면 바로 돌아갑니다.',
      },
      button: {
        label: { ko: 'programming-code 저장소' },
        href: 'https://github.com/lec-programming/programming-code',
      },
    },
    /** 헤더에 "실습 환경" 항목을 더해 도구 카탈로그로 연결한다. */
    browse: { href: '/categories/env/', label: { ko: '실습 환경' } },
  },
  ui: {
    ko: {
      'site.tagline': '고급프로그래밍 (SIT1001): 강의 자료, 슬라이드, 용어집',
      'footer.contribute': '연세대학교 고급프로그래밍 강의 자료',
    },
  } as Record<string, Record<string, string>>,
};

export type SiteConfig = typeof site;
