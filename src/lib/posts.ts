import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 排序用的时间：有 updateDate 用 updateDate，否则用发布时间 */
export function postTime(post: Post): Date {
  return post.data.updateDate ?? post.data.date;
}

/** 按更新时间倒序，同一时间再按发布时间倒序 */
function byUpdatedDesc(a: Post, b: Post): number {
  return postTime(b).valueOf() - postTime(a).valueOf() || b.data.date.valueOf() - a.data.date.valueOf();
}

/** 是否在发布之后更新过 */
export function isUpdated(post: Post): boolean {
  const { updateDate, date } = post.data;
  return !!updateDate && updateDate.valueOf() > date.valueOf();
}

/**
 * 取出全部已发布文章，按更新时间倒序。
 * 草稿（frontmatter 里 draft: true）只在开发环境可见，方便预览。
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(byUpdatedDesc);
}

/** 相邻文章，用于文章页的上一篇 / 下一篇 */
export function getNeighbors(posts: Post[], id: string) {
  const index = posts.findIndex((post) => post.id === id);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

export interface YearGroup {
  year: string;
  posts: Post[];
}

/** 按年份分组，年份从大到小 */
export function groupByYear(posts: Post[]): YearGroup[] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    const year = String(postTime(post).getFullYear());
    const bucket = groups.get(year);
    if (bucket) {
      bucket.push(post);
    } else {
      groups.set(year, [post]);
    }
  }
  return [...groups.entries()]
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, items]) => ({ year, posts: items }));
}

export interface CountedTerm {
  name: string;
  count: number;
}

/** 统计分类，附文章数，按数量倒序 */
export function collectCategories(posts: Post[]): CountedTerm[] {
  return countTerms(posts.map((post) => post.data.category));
}

/** 统计标签，附出现次数，按数量倒序 */
export function collectTags(posts: Post[]): CountedTerm[] {
  return countTerms(posts.flatMap((post) => post.data.tags));
}

function countTerms(terms: string[]): CountedTerm[] {
  const counts = new Map<string, number>();
  for (const term of terms) {
    if (!term) continue;
    counts.set(term, (counts.get(term) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
    .map(([name, count]) => ({ name, count }));
}

/** 中文友好：2026 年 12 月 3 日 */
export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (style === 'short') {
    return `${month} 月 ${day} 日`;
  }
  return `${year} 年 ${month} 月 ${day} 日`;
}

/** 给 <time datetime> 用的机器可读格式 */
export function isoDate(date: Date): string {
  return date.toISOString();
}

/**
 * 估算阅读时长（分钟）。代码块不计入，中文按 400 字/分钟、
 * 西文按 200 词/分钟折算，最少 1 分钟。
 */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  const latin = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 400 + latin / 200));
}

/**
 * 字数统计：中文、英文、数字各算一个字，代码块也计入（技术文章里代码就是内容）。
 * 只做粗估，标点和空白不算。
 */
export function countWords(body: string | undefined): number {
  if (!body) return 0;
  const text = body.replace(/<[^>]+>/g, ' ');
  const matches = text.match(/[\u3400-\u9fff]|[A-Za-z0-9]/g);
  return matches ? matches.length : 0;
}

/** 分类页地址 */
export function categoryHref(category: string): string {
  return `/blog/category/${encodeURIComponent(category)}/`;
}

/** 标签页地址 */
export function tagHref(tag: string): string {
  return `/blog/tag/${encodeURIComponent(tag)}/`;
}

/** 文章地址 */
export function postHref(post: Post): string {
  return `/blog/${post.id}/`;
}
