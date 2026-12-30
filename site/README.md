# 강의 사이트

[stack-site-builder](https://github.com/CodeComposeStudio/stack-site-builder) 테마를 쓰는
Astro 사이트. 이 폴더에는 **콘텐츠와 사이트 데이터만** 있다. 화면과 기능은 모두 테마가
제공한다.

## 개발 명령

Docker로 띄우는 방법은 [루트 README](../README.md) 참고. Node 24 이상과 pnpm이 있으면
직접 돌려도 된다.

```sh
pnpm install
pnpm dev       # http://localhost:4321/lecture/
pnpm build
pnpm check
```

## 콘텐츠를 어디에 쓰나

| 무엇 | 어디에 | 주소 |
| --- | --- | --- |
| 교안 | `src/content/courses/ko/<슬러그>.mdx` | `/course/<슬러그>/` |
| 슬라이드 | `src/content/slides/ko/<슬러그>/index.mdx` | `/slides/<슬러그>/` |
| 안내 글 | `src/content/articles/ko/<슬러그>.mdx` | `/article/<슬러그>/` |
| 소개 | `src/content/pages/ko/about.mdx` | `/about/` |
| 도구 소개 | `src/content/stacks/ko/<슬러그>.mdx` | `/stack/<슬러그>/` |

## 사이트 데이터

| 파일 | 하는 일 |
| --- | --- |
| `src/data/site.ts` | 이름, 저장소 링크, 섹션, 홈 카드 |
| `src/data/course-categories.ts` | 교안의 분류 |
| `src/data/article-categories.ts` | 글의 분류 |
| `src/data/categories.ts` | 도구 소개의 분류 |
| `src/data/concept-categories.ts` | 쓰지 않지만 테마가 불러오므로 남겨 둔다 |
| `src/data/glossary.mjs` | `[[용어]]` 링크의 대상 |
| `src/data/traces/` | `CodeTrace`가 보여 주는 실행 기록. `scripts/trace.sh`가 만든다 |

## 슬라이드

```mdx
import Slide from 'stack-site-builder/components/Slide.astro';

<Slide class="cover">    {/* 표지 */}
<Slide>                  {/* 일반 */}
<Slide class="center">   {/* 짧은 내용을 가운데에 */}
<Slide class="compact">  {/* 코드 블록이 있을 때 */}
```

제목 아래 부제는 `::sub[내용]`으로 쓴다.
