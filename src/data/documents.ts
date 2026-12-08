/**
 * 文档站配置：文档列表 + 每个文档的侧边导航。
 * 改这里就能改 /documents/ 首页的列表顺序，以及各文档的章节结构。
 */

export type DocStatus = 'done' | 'wip';

export interface DocNavItem {
  title: string;
  /** 站内完整路径，如 /documents/vue-patterns/components/ */
  href?: string;
  items?: DocNavItem[];
}

export interface DocProject {
  /** URL 前缀：/documents/<slug>/ */
  slug: string;
  title: string;
  /** 取自文档自己的介绍文字，没有就留空 */
  summary: string;
  /** 列表上的图标 */
  icon: string;
  status: DocStatus;
  /** 文档入口页 */
  entry: string;
  /** 原文链接 */
  source?: { label: string; href: string };
  /** 外部站点：entry 直接当链接用，新标签页打开 */
  external?: boolean;
  /** 手写的侧边栏；不写就按目录结构自动生成 */
  nav?: DocNavItem[];
}

export const statusLabel: Record<DocStatus, string> = {
  done: '已完成',
  wip: '未完成',
};

const doc = (slug: string, path: string) => `/documents/${slug}/${path}/`;

export const documents: DocProject[] = [
  {
    slug: 'vue-patterns',
    title: 'Vue 设计模式',
    summary: '历时一周翻译完了，英语水平亟待提升。',
    icon: '🧩',
    status: 'done',
    entry: doc('vue-patterns', 'about'),
    source: { label: '英文版原版', href: 'https://www.patterns.dev/vue/' },
    nav: [
      { title: '关于：Vue 设计模式', href: doc('vue-patterns', 'about') },
      { title: '简介', href: doc('vue-patterns', 'introduction') },
      {
        title: '设计模式',
        items: [
          { title: '组件', href: doc('vue-patterns', 'components') },
          { title: '组合式', href: doc('vue-patterns', 'composables') },
          {
            title: '容器/展示模式',
            href: doc('vue-patterns', 'container-presentational-pattern'),
          },
          { title: '数据提供者模式', href: doc('vue-patterns', 'data-provider-pattern') },
          { title: '动态组件', href: doc('vue-patterns', 'dynamic-components') },
          { title: '依赖注入', href: doc('vue-patterns', 'provide-inject') },
          { title: '<script setup>', href: doc('vue-patterns', 'script-setup') },
          { title: '状态管理', href: doc('vue-patterns', 'state-management') },
        ],
      },
      {
        title: '渲染模式',
        items: [
          { title: '渲染函数', href: doc('vue-patterns', 'render-functions') },
          { title: '无渲染组件', href: doc('vue-patterns', 'renderless-components') },
        ],
      },
      {
        title: '性能模式',
        items: [{ title: '异步组件', href: doc('vue-patterns', 'async-components') }],
      },
    ],
  },
  {
    slug: 'mos-c',
    title: 'C 语言入门代码书',
    summary: '写于 2015 年 9 月，给 MOS 新生培训用。',
    icon: '📘',
    status: 'done',
    entry: doc('mos-c', 'about'),
  },
  {
    slug: 'memos',
    title: 'Memos 中文文档',
    summary: '俯拾即是，尽归己有',
    icon: '📝',
    status: 'done',
    entry: '/documents/memos/',
    nav: [
      { title: 'Memos 中文文档', href: '/documents/memos/' },
      { title: '关于：Memos 中文文档', href: '/documents/memos/about/' },
      { title: '文档导航', href: '/documents/memos/docs/' },
      { title: '快速开始', href: '/documents/memos/getting-started/' },
      {
        title: '部署',
        href: '/documents/memos/deploy/',
        items: [
          { title: '二进制', href: '/documents/memos/deploy/binary/' },
          { title: 'Docker', href: '/documents/memos/deploy/docker/' },
          { title: 'Docker Compose', href: '/documents/memos/deploy/docker-compose/' },
          { title: '从源代码构建', href: '/documents/memos/deploy/development/' },
          { title: 'K8s', href: '/documents/memos/deploy/kubernetes/' },
          { title: '反向代理', href: '/documents/memos/deploy/reverse-proxy/' },
        ],
      },
      {
        title: '配置',
        href: '/documents/memos/configuration/',
        items: [
          { title: '环境变量', href: '/documents/memos/configuration/environment-variables/' },
          { title: '数据库', href: '/documents/memos/configuration/database/' },
          { title: '存储', href: '/documents/memos/configuration/storage/' },
          { title: '认证', href: '/documents/memos/configuration/authentication/' },
          { title: '安全', href: '/documents/memos/configuration/security/' },
        ],
      },
      {
        title: '使用',
        href: '/documents/memos/usage/',
        items: [
          { title: '笔记', href: '/documents/memos/usage/memos/' },
          { title: '附件', href: '/documents/memos/usage/attachments/' },
          { title: 'Markdown 写作', href: '/documents/memos/usage/writing-markdown/' },
          { title: '标签', href: '/documents/memos/usage/tags/' },
          { title: '捷径', href: '/documents/memos/usage/shortcuts/' },
          { title: '分享', href: '/documents/memos/usage/sharing/' },
          { title: '搜索和归档', href: '/documents/memos/usage/search-archive/' },
        ],
      },
      {
        title: '运维',
        href: '/documents/memos/operations/',
        items: [
          { title: '架构', href: '/documents/memos/operations/architecture/' },
          { title: '备份和恢复', href: '/documents/memos/operations/backup-restore/' },
          { title: '性能优化', href: '/documents/memos/operations/performance-tuning/' },
        ],
      },
      {
        title: '开发',
        href: '/documents/memos/development/',
        items: [
          { title: '安装', href: '/documents/memos/development/setup/' },
          { title: '构建', href: '/documents/memos/development/building/' },
          { title: '测试', href: '/documents/memos/development/testing/' },
          { title: '贡献', href: '/documents/memos/development/contributing/' },
        ],
      },
      {
        title: '集成',
        href: '/documents/memos/integrations/',
        items: [
          { title: 'RSS', href: '/documents/memos/integrations/rss/' },
          { title: 'Telegram 机器人', href: '/documents/memos/integrations/telegram-bot/' },
          { title: '钩子', href: '/documents/memos/integrations/webhooks/' },
        ],
      },
      {
        title: '管理',
        href: '/documents/memos/admin/',
        items: [
          { title: '实例设置', href: '/documents/memos/admin/instance-settings/' },
          { title: '用户和角色', href: '/documents/memos/admin/users-roles/' },
          { title: '令牌', href: '/documents/memos/admin/tokens/' },
        ],
      },
      {
        title: '故障排查',
        href: '/documents/memos/troubleshooting/',
        items: [{ title: '常见问题', href: '/documents/memos/troubleshooting/common-issues/' }],
      },
      { title: 'FAQ', href: '/documents/memos/faq/' },
    ],
  },
  {
    slug: 'memos2025',
    title: 'Memos 中文文档 2025',
    summary: '你好！欢迎阅读我翻译的文档，能帮助到你是我的荣幸。',
    icon: '📚',
    status: 'done',
    entry: '/documents/memos2025/',
  },
  {
    slug: 'inquirer',
    title: 'Inquirer 中文文档',
    summary: '',
    icon: '⌨️',
    status: 'wip',
    entry: '/documents/inquirer/',
  },
  {
    slug: 'vanilla-patterns',
    title: 'JS 设计模式',
    summary: '',
    icon: '🍦',
    status: 'wip',
    entry: doc('vanilla-patterns', 'about'),
    source: { label: '英文版原版', href: 'https://www.patterns.dev/vanilla' },
  },
  {
    slug: 'vscode-extension-doc',
    title: 'VS Code 插件开发文档',
    summary: '',
    icon: '🧰',
    status: 'wip',
    entry: doc('vscode-extension-doc', 'index_xt'),
  },
];

/** 按 slug 找文档 */
export const findDoc = (slug: string) => documents.find((item) => item.slug === slug);
