import type { DocNavItem } from '../data/documents';

export interface DocEntry {
  id: string;
  title: string;
}

/** 把导航树摊平成按显示顺序排列的链接列表 */
export function flattenNav(nav: DocNavItem[]): { title: string; href: string }[] {
  const out: { title: string; href: string }[] = [];
  for (const item of nav) {
    if (item.href) out.push({ title: item.title, href: item.href });
    if (item.items) out.push(...flattenNav(item.items));
  }
  return out;
}

/**
 * 没有手写侧边栏的文档，按内容目录结构自动生成：
 * 根级页面顺序排列，子目录合成一组，组名取该目录下 index 的标题。
 */
export function buildAutoNav(slug: string, entries: DocEntry[]): DocNavItem[] {
  const prefix = `${slug}/`;
  const rest = entries
    .filter((entry) => entry.id.startsWith(prefix))
    .map((entry) => ({ ...entry, sub: entry.id.slice(prefix.length) }))
    .sort((a, b) => a.sub.localeCompare(b.sub));

  const top: DocNavItem[] = [];
  const groups = new Map<string, DocNavItem[]>();

  for (const entry of rest) {
    const parts = entry.sub.split('/');
    const link: DocNavItem = { title: entry.title, href: `/documents/${entry.id}/` };
    if (parts.length === 1) {
      top.push(link);
    } else {
      const key = parts[0];
      const bucket = groups.get(key) ?? [];
      bucket.push(link);
      groups.set(key, bucket);
    }
  }

  for (const [key, items] of groups) {
    const index = rest.find((entry) => entry.sub === `${key}/index`);
    top.push({ title: index?.title ?? key, items });
  }
  return top;
}
