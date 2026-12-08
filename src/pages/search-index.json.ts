import type { APIRoute } from 'astro';
import { buildSearchDocs } from '../lib/search';

/**
 * 搜索索引：构建时生成 /search-index.json，
 * 浏览器第一次打开搜索框时才去拿。
 */
export const GET: APIRoute = async () => {
  const docs = await buildSearchDocs();
  return new Response(JSON.stringify({ docs }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
