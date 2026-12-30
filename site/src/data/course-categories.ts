import { buildTree, type Category } from 'stack-site-builder/lib/category-tree';

/**
 * `courses` 컬렉션의 분류 체계. C 주제 9개와 실습 4개를 성격별로 묶는다.
 * 주차(진도)와는 다른 축이다. 대응표는 docs/course-plan.md 참고
 */
export const courseCategories: Category[] = [
  {
    id: 'basics',
    label: { ko: 'C 기초' },
    description: {
      ko: '첫 프로그램부터 입출력, 표현식, 선택문과 루프, 배열, 함수까지',
    },
  },
  {
    id: 'pointers',
    label: { ko: '포인터와 자료구조' },
    description: {
      ko: '포인터, 문자열, 구조체, 동적 메모리와 연결 리스트',
    },
  },
  {
    id: 'labs',
    label: { ko: '프로젝트 실습' },
    description: {
      ko: 'AI 에이전트와 GitHub로 내 프로그램을 설계하고 공개하기까지',
    },
  },
  {
    id: 'course-uncategorized',
    label: { ko: '미분류' },
    description: { ko: '아직 분류에 들어가지 않은 강의' },
  },
];

export const courseTree = buildTree(courseCategories);

/** Validation map for content.config.ts (strict category ids at build time). */
export const courseCategoryMap = courseTree.map;

/** Id of the fallback category that holds courses without a real category. */
export const UNCATEGORIZED_COURSE = 'course-uncategorized';

/** Resolve a course's `category` to a real tree id (unknown → uncategorized). */
export const courseCatOf = (category?: string | null): string =>
  category && courseTree.map.has(category) ? category : UNCATEGORIZED_COURSE;
