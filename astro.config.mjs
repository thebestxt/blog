// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import { satteri } from '@astrojs/markdown-satteri';
import { vitePressContainers } from './src/lib/mdast-containers.mjs';
import { friendsExternalLinksNewTab } from './src/lib/hast-friends-links.mjs';
import { wrapTables } from './src/lib/hast-table-wrap.mjs';
import { vitePressCodeMarkers } from './src/lib/shiki-code-markers.mjs';
import site from './src/site.config';

// https://astro.build/config
export default defineConfig({
  // 站点地址（canonical / RSS 用），与 src/site.config.ts 的 url 保持一致
  site: site.url,
  integrations: [mdx(), vue()],
  markdown: {
    // VitePress 的 [!code ++] / [!code --] 行标记，由插件在 Shiki 高亮时处理
    shikiConfig: { transformers: [vitePressCodeMarkers] },
    // 打开 ::: 容器语法与标题属性（{#id}），交由下面的插件转成带样式的块
    processor: satteri({
      features: { directive: true, attributes: true },
      mdastPlugins: [vitePressContainers],
      // 友链页的外链统一在新标签页打开（只作用于 friends.md）
      // 表格统一包一层横向滚动容器，超宽时不撑开正文列
      hastPlugins: [friendsExternalLinksNewTab, wrapTables],
    }),
  },
  vite: {
    resolve: {
      // 防止出现重复的 vue 实例（会导致组件渲染时内部状态为 null）
      dedupe: ['vue'],
    },
    // 这些依赖是运行时才被发现的，预构建一下，避免 dev 下出现 504 (Outdated Optimize Dep)
    optimizeDeps: {
      include: [
        '@vue-flow/core',
        '@vue-flow/background',
        '@vue-flow/controls',
        '@vue-flow/minimap',
        '@dagrejs/dagre',
        'markdown-it',
        'element-plus',
        'vue',
      ],
    },
  },
});
