import { DefaultTheme } from "vitepress";

type SearchType = {
  provider: "local";
  options?: DefaultTheme.LocalSearchOptions | undefined;
} | {
  provider: "algolia";
  options: DefaultTheme.AlgoliaSearchOptions;
} | undefined

const search: SearchType = {
    provider: 'local',
    options: {
      miniSearch: {
        /**
         * @type {Pick<import('minisearch').Options, 'extractField' | 'tokenize' | 'processTerm'>}
         */
        options: {
          /* ... */
        },
        /**
         * @type {import('minisearch').SearchOptions}
         * @default
         * { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } }
         */
        searchOptions: {
          /* ... */
        }
      },
      _render(src, env, md) {
        const html = md.render(src, env)
        if (env.frontmatter?.search === false) return ''
        // 排除生活博客的内容
        if (env.relativePath.startsWith('z/')) return ''
        return html
      }
    }
  }

  export default search