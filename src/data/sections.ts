/**
 * 博客里"文档形态"的分区（Flexbox Froggy、CSS 动画、浏览器渲染原理）。
 * 内容在 src/content/sections/，默认页面挂在 /pages/<slug>/ 下；
 * 配了 base 的分区（浏览器渲染原理）挂在自己的地址下，博客列表用占位文章收录。
 */
import type { DocProject } from './documents';

export interface SectionProject extends DocProject {
  /** 自定义 URL 前缀，以 / 结尾；不填就是 /pages/<slug>/ */
  base?: string;
}

export const sections: SectionProject[] = [
  {
    slug: 'flexbox-froggy',
    title: 'Flexbox Froggy',
    summary: '可以用游戏的方式学习弹性盒布局。',
    icon: '🐸',
    status: 'done',
    entry: '/pages/flexbox-froggy/base/',
    nav: [
      { title: '关于：Flexbox Froggy', href: '/pages/flexbox-froggy/about/' },
      { title: '基础部分', href: '/pages/flexbox-froggy/base/' },
      { title: '中等难度', href: '/pages/flexbox-froggy/middle/' },
      { title: '进阶难度', href: '/pages/flexbox-froggy/hard/' },
      { title: 'Flexbox 属性表', href: '/pages/flexbox-froggy/flexbox-table/' },
    ],
  },
  {
    slug: 'css-animations',
    title: 'CSS 动画',
    summary: '跟着 css-animations.io 一步步学 CSS 动画。',
    icon: '🎞️',
    status: 'done',
    entry: '/pages/css-animations/s1/',
    source: { label: 'css-animations.io', href: 'https://css-animations.io/' },
    nav: [
      { title: '关于：css-animations.io', href: '/pages/css-animations/about/' },
      { title: '第一部分：创建动画、分配动画、播放次数、方向、延迟', href: '/pages/css-animations/s1/' },
      { title: '第二部分：动画播放前后状态', href: '/pages/css-animations/s2/' },
      { title: '第三部分：动画状态、时间曲线', href: '/pages/css-animations/s3/' },
      { title: 'CSS 动画属性', href: '/pages/css-animations/animations-prop/' },
    ],
  },
  {
    slug: 'browser-render',
    title: '浏览器渲染原理',
    summary: '',
    icon: '🖥️',
    status: 'done',
    entry: '/blog/frontend/browser_render/',
    base: '/blog/frontend/browser_render/',
    nav: [
      { title: '面试题', href: '/blog/frontend/browser_render/meeting_question/' },
      { title: '代码', href: '/blog/frontend/browser_render/code/' },
      { title: '计算过程', href: '/blog/frontend/browser_render/css_calc/' },
      { title: '包含块', href: '/blog/frontend/browser_render/css_include_block/' },
    ],
  },
];

export const findSection = (slug: string) => sections.find((item) => item.slug === slug);
