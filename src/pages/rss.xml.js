import rss from '@astrojs/rss';
import site from '../site.config';
import { getPosts, postHref, postTime } from '../lib/posts';

/** 没写 description 时，从正文里截一段纯文本当摘要 */
function excerpt(body, fallback) {
  if (!body) return fallback;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return fallback;
  return text.length > 140 ? `${text.slice(0, 140)}…` : text;
}

/**
 * 全站文章 RSS：/rss.xml
 * 只收录已发布文章（draft 在构建时会被 getPosts 过滤掉），
 * 带 link 的占位文章直接指向它真正的地址。
 */
export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: `${site.name} · 文章`,
    description: site.description,
    site: context.site ?? new URL(site.url),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description || excerpt(post.body, post.data.category),
      pubDate: postTime(post),
      link: post.data.link ?? postHref(post),
      categories: [...new Set([post.data.category, ...post.data.tags].filter(Boolean))],
      author: site.author.email,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}
