/**
 * 站内搜索的索引数据。
 *
 * 把各内容集合的 Markdown 正文压成纯文本，构建时输出到 /search-index.json，
 * 浏览器打开搜索框时再一次性拉下来，在本地做匹配（跟 VitePress 的本地搜索一样，
 * 不需要服务端）。
 */

import { getCollection } from 'astro:content';
import { findDoc } from '../data/documents';
import { findGameGuide } from '../data/game';
import { findSection } from '../data/sections';

export interface SearchDoc {
  /** 页面地址 */
  url: string;
  /** 页面标题 */
  title: string;
  /** 结果里的分组，例如「文章 · 技术学习」 */
  section: string;
  /** 正文纯文本 */
  text: string;
  /** 文章发布时间，空查询时用来列出最近更新 */
  date?: string;
}

/** 单页索引的正文上限。文档动辄几万字，全量塞进去索引会太大 */
const MAX_TEXT = 12000;

/**
 * Markdown / MDX 转纯文本。
 * 只做搜索需要的剥离：代码块保留文字（技术文章里经常搜 API 名），
 * 围栏、标题井号、表格竖线、链接地址这些噪声全部去掉。
 */
export function toPlainText(source: string): string {
  let text = source;

  // MDX 的 import / export 语句
  text = text.replace(/^[ \t]*(?:import|export)\s[^\n]*$/gm, ' ');
  // MDX 注释
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');

  // 代码围栏本身，里面的内容留着
  text = text.replace(/^[ \t]*(?:```|~~~)[^\n]*$/gm, '\n');

  // HTML 标签（含 MDX 组件）
  text = text.replace(/<[^>]+>/g, ' ');

  // 图片：保留 alt
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1');
  // 行内链接 [文字](地址)
  text = text.replace(/\[([^\]]*)\]\((?:[^()]|\([^)]*\))*\)/g, '$1');
  // 引用式链接 [文字][id]
  text = text.replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1');
  // 链接定义 [id]: https://...
  text = text.replace(/^[ \t]{0,3}\[[^\]]+\]:[ \t]*\S+.*$/gm, ' ');
  // 脚注引用 [^1]
  text = text.replace(/\[\^[^\]]*\]/g, ' ');

  // 标题、引用、列表前缀
  text = text.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '');
  text = text.replace(/^[ \t]{0,3}>[ \t]?/gm, '');
  text = text.replace(/^[ \t]{0,3}(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?/gm, '');
  // VitePress 容器标记 ::: tip 之类
  text = text.replace(/^[ \t]*:::[^\n]*$/gm, ' ');

  // 表格分隔行和竖线
  text = text.replace(/^[ \t]*\|?[ \t:|-]+\|[ \t:|-]*$/gm, ' ');
  text = text.replace(/\|/g, ' ');

  // 强调、删除线、行内代码
  text = text.replace(/(\*\*|__)(.*?)\1/g, '$2');
  text = text.replace(/~~(.*?)~~/g, '$1');
  text = text.replace(/`([^`]*)`/g, '$1');

  // 常见 HTML 实体
  text = text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  return text
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function bodyText(body: string | undefined): string {
  if (!body) return '';
  const text = toPlainText(body);
  return text.length > MAX_TEXT ? text.slice(0, MAX_TEXT).trimEnd() : text;
}

/** 纯站内页面（没有 Markdown 正文的那些），标题沿用导航里的叫法 */
const STATIC_PAGES: { title: string; url: string }[] = [
  { title: '文章', url: '/blog/' },
  { title: '分类', url: '/blog/categories/' },
  { title: '标签', url: '/blog/tags/' },
  { title: '开源贡献', url: '/opensource/' },
  { title: '文档站', url: '/documents/' },
  { title: '简历', url: '/me/' },
  { title: '游戏房', url: '/game/about/' },
  { title: 'Bean', url: '/bean/' },
  { title: '用过的设备', url: '/pages/devices/' },
  { title: '友情链接', url: '/pages/friends/' },
  { title: '作品站', url: '/pages/children/' },
  { title: '关于', url: '/pages/about/' },
  { title: '我和二狗', url: '/pages/withergou/' },
  { title: '魂斗罗', url: '/game/contra/' },
  { title: '街机', url: '/game/sr/' },
];

/** 汇总所有可搜索的页面，按「文章 → 文档 → 博客专题 → 游戏 → 页面」排列 */
export async function buildSearchDocs(): Promise<SearchDoc[]> {
  const [posts, docs, sections, game, hades] = await Promise.all([
    getCollection('posts'),
    getCollection('docs'),
    getCollection('sections'),
    getCollection('game'),
    getCollection('hades'),
  ]);

  const out: SearchDoc[] = [];

  for (const post of posts) {
    if (post.data.link) continue; // 指向别处的占位文章，本身没有页面
    if (!import.meta.env.DEV && post.data.draft) continue; // 草稿不上线
    out.push({
      url: `/blog/${post.id}/`,
      title: post.data.title,
      section: `文章 · ${post.data.category}`,
      text: bodyText(post.body),
      date: post.data.date.toISOString(),
    });
  }

  for (const doc of docs) {
    if (doc.id === 'memos') continue; // 自定义首页的正文，不单独索引
    const slug = doc.id.split('/')[0];
    const project = findDoc(slug);
    out.push({
      url: `/documents/${doc.id}/`,
      title: doc.data.title,
      section: `文档 · ${project?.title ?? '文档站'}`,
      text: bodyText(doc.body),
    });
  }

  for (const entry of sections) {
    const slug = entry.id.split('/')[0];
    const project = findSection(slug);
    const sub = entry.id === slug ? '' : entry.id.slice(slug.length + 1);
    // 配了 base 的分区挂在自定义地址下，其余在 /pages/ 下
    const url = project?.base
      ? sub
        ? `${project.base}${sub}/`
        : project.base
      : `/pages/${entry.id}/`;
    out.push({
      url,
      title: entry.data.title,
      section: `博客 · ${project?.title ?? '专题'}`,
      text: bodyText(entry.body),
    });
  }

  for (const entry of game) {
    const guide = findGameGuide(entry.id.split('/')[0]);
    out.push({
      url: `/game/${entry.id}/`,
      title: entry.data.title,
      section: `游戏房 · ${guide?.title ?? '攻略'}`,
      text: bodyText(entry.body),
    });
  }

  for (const entry of hades) {
    out.push({
      url: `/game/hades/${entry.id}/`,
      title: entry.data.title,
      section: '游戏房 · 哈迪斯 II',
      text: bodyText(entry.body),
    });
  }

  for (const page of STATIC_PAGES) {
    out.push({ ...page, section: '页面', text: '' });
  }

  return out;
}
