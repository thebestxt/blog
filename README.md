# Hikari Blog

用 [Astro](https://astro.build) 搭的个人博客：Markdown / MDX 写内容，目录自动按时间生成，不依赖任何数据库或 CMS。

## 开发

需要 Node.js >= 22.23.4（Astro 7 的要求）。

```bash
pnpm install
pnpm dev      # 本地开发，默认 http://localhost:4321
pnpm build    # 产出静态文件到 dist/
pnpm preview  # 预览构建结果
```

## 写文章

在 `src/content/posts/` 下新建 `.md` 或 `.mdx` 文件即可，文件名就是 URL：

```
src/content/posts/my-first-post.md  ->  /blog/my-first-post/
```

frontmatter 支持这些字段：

```yaml
---
title: 文章标题            # 必填
description: 一句话摘要     # 可选，列表页和 SEO 会用到
date: 2026-12-03           # 必填，决定目录排序
updated: 2026-12-05        # 可选，显示「更新于」
category: 技术             # 可选，默认「随笔」
tags: [Astro, 前端]        # 可选
draft: true                # 可选，草稿只在 pnpm dev 时可见
---
```

不需要维护任何目录文件：文章列表、年份分组、分类页、标签页、上一篇/下一篇都是从 frontmatter 自动生成的。

### 正文放在别处的文章

如果内容其实是独立的文档区（比如 `Flexbox Froggy`），可以放一篇占位 Markdown，用 `link` 指向真正的地址：

```yaml
---
title: Flexbox Froggy
date: 2024-07-18 18:05:31
category: 前端
link: /pages/flexbox-froggy/
---

一句话说明，可选。
```

这样它照样进文章列表、分类页，点进去直接跳到 `link`，不会生成 `/blog/<slug>/` 详情页。

## 站点配置

名称、标题模板、副标题、作者信息、导航、页脚都在 `src/site.config.ts`，改完刷新即可。发布前记得把 `url` 换成真实域名。

页脚是一个居中、逐行的数组，第一行版权、第二行备案号，后面可以随意加：

```ts
footer: {
  since: 2026,
  lines: [
    '© {year} {name}',                                                    // 支持 {year} / {name} 占位符
    { text: '京ICP备 00000000 号-1', href: 'https://beian.miit.gov.cn/' }, // 需要跳转就写成对象
    '本站内容采用 CC BY-NC-SA 4.0 协议',
  ],
},
```

## 目录结构

```
src/
├── site.config.ts          # 全站配置（站点名 / 作者 / 页脚 / 导航）
├── content.config.ts       # 内容集合与 frontmatter schema
├── content/posts/          # Markdown / MDX 文章
├── lib/posts.ts            # 查询、排序、分组、日期与阅读时长等工具函数
├── layouts/BaseLayout.astro# HTML 骨架、SEO meta、页头页脚
├── components/             # Header / Footer / 文章卡片 / 目录
├── styles/global.css       # 设计变量与全部样式（含深色模式）
└── pages/
    ├── index.astro         # 首页
    ├── 404.astro           # 404
    └── blog/
        ├── index.astro     # 文章目录（按年份分组）
        ├── [...slug].astro # 文章详情
        ├── category/[category].astro
        └── tag/[tag].astro
```

## 订阅

RSS 输出在 `/rss.xml`（构建后是 `dist/rss.xml`），地址是 `https://thebestxt.cc/rss.xml`。
所有页面的 `<head>` 里都带了 `rel="alternate"` 声明，阅读器一般能自动发现。

- 生成逻辑在 `src/pages/rss.xml.js`，数据来自 `getPosts()`：草稿（`draft: true`）不会进 feed。
- 带 `link` 的占位文章，feed 里直接用 `link` 指向的地址，不会生成 404。
- 改了 `src/site.config.ts` 里的 `url` 后，feed 里的链接会自动跟着变（`astro.config.mjs` 的 `site` 读的是同一个值）。

## 其他

- 深浅色跟随系统 `prefers-color-scheme`，没有手动切换。
- 代码高亮用 Astro 内置的 Shiki（`github-dark` 主题），代码块底色统一成站点的深色。
- 支持 KaTeX 等扩展：在 `astro.config.mjs` 里加 remark/rehype 插件即可。
- 想加 sitemap 的话，装 `@astrojs/sitemap` 并在 `astro.config.mjs` 的 `integrations` 里注册即可。
