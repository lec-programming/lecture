// @ts-check
// 2027-1 고급프로그래밍 강의 사이트. 사이트 수준 설정만 두고, 라우트·컴포넌트·
// 마크다운 파이프라인은 전부 stack-site-builder 테마가 제공한다.
// 로케일은 한국어 하나다. 늘리려면 여기의 locales와 site.ts의 locales를 함께
// 고치고 콘텐츠 폴더(en/, zh/)를 만든다. 테마가 폴더명에서 로케일을 두 글자로
// 잘라내므로 중국어는 `zh`를 쓴다.
//
// GitHub Pages 프로젝트 사이트로 공개하므로 base 경로 아래 산다.
// 저장소 이름이 바뀌면 아래 `base` 상수도 함께 바꿔야 한다.
import { defineConfig } from 'astro/config';
import aasTheme from 'stack-site-builder';
import { glossary } from './src/data/glossary.mjs';
import { site } from './src/data/site';

const base = '/lecture';

// 본문 마크다운의 내부 절대 링크(`[텍스트](/article/…)`)에 base를 붙인다.
// 테마의 위키링크는 상대 경로로 렌더해 base 문제가 없지만, 일반 마크다운
// 링크는 그대로 나가서 프로젝트 사이트에서 404가 된다. 콘텐츠는 base를
// 모른 채 `/article/…`로 쓰고, 접두는 빌드가 책임진다.
// (mdast link/definition 노드만 처리한다. 본문에 raw HTML <a>는 쓰지 않는다)
function remarkBaseLinks() {
  /** @param {any} node */
  const walk = (node) => {
    if (!node) return;
    if (
      (node.type === 'link' || node.type === 'definition') &&
      typeof node.url === 'string' &&
      node.url.startsWith('/') &&
      !node.url.startsWith('//') &&
      node.url !== base &&
      !node.url.startsWith(`${base}/`)
    ) {
      node.url = base + node.url;
    }
    for (const child of node.children ?? []) walk(child);
  };
  return (/** @type {any} */ tree) => walk(tree);
}

// 테마의 스타일은 그대로 두고, 모든 페이지에 이 사이트의 CSS를 더한다.
/** @type {import('astro').AstroIntegration} */
const siteStyles = {
  name: 'site-styles',
  hooks: {
    'astro:config:setup': ({ injectScript }) => {
      injectScript('page-ssr', "import '/src/styles/code.css';");
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://lec-programming.github.io',
  base,

  i18n: {
    locales: ['ko'],
    defaultLocale: 'ko',
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // 테마가 자기 remark 플러그인들을 updateConfig로 합치므로, 여기 것과
  // 공존한다.
  markdown: {
    remarkPlugins: [remarkBaseLinks],
  },

  // `sections`는 site.ts에서 선언해 여기로 전달한다. 꺼진 섹션은 테마가 라우트
  // 주입을 건너뛰고, site.ts 쪽에서 헤더 내비 항목도 숨긴다.
  integrations: [aasTheme({ glossary, sections: site.sections }), siteStyles],
});
