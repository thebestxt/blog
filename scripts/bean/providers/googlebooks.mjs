import {
  BeanError,
  cleanText,
  envValue,
  fetchJson,
  uniqueStrings,
  yearFromDate,
} from '../lib.mjs';

/** 书用 Google Books 的 volumeId */
export async function fetchGoogleBooks(rawId) {
  const url = new URL(`https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(rawId)}`);
  const apiKey = envValue('GOOGLE_BOOKS_API_KEY');
  if (apiKey) url.searchParams.set('key', apiKey);

  const data = await fetchJson(url.href, {
    headers: { 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' },
  });

  if (data.error) {
    throw new BeanError(
      `Google Books 请求失败：${data.error.message ?? data.error.code ?? '未知错误'}${
        !apiKey ? '。可以尝试在 .env 里配置 GOOGLE_BOOKS_API_KEY。' : ''
      }`,
    );
  }

  const volume = data.volumeInfo;
  if (!volume) {
    throw new BeanError(`Google Books 没有找到 volumeId：${rawId}`);
  }

  const title = cleanText([volume.title, volume.subtitle].filter(Boolean).join('：'));
  if (!title) {
    throw new BeanError(`Google Books 返回的书缺少标题：${rawId}`);
  }

  const identifiers = volume.industryIdentifiers ?? [];
  const isbn =
    identifiers.find((item) => item.type === 'ISBN_13')?.identifier ??
    identifiers.find((item) => item.type === 'ISBN_10')?.identifier;

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('作者', volume.authors ?? []);
  addInfo('类型', volume.categories ?? []);
  addInfo('页数', volume.pageCount ? `${volume.pageCount} 页` : undefined);
  addInfo('ISBN', isbn);
  addInfo('语言', volume.language);

  const imageUrl = (
    volume.imageLinks?.thumbnail ??
    volume.imageLinks?.smallThumbnail ??
    undefined
  )?.replace(/^http:/, 'https:');
  const sourceUrl = (
    volume.infoLink || `https://books.google.com/books?id=${encodeURIComponent(rawId)}`
  ).replace(/^http:/, 'https:');

  return {
    title,
    year: yearFromDate(volume.publishedDate),
    company: volume.publisher ? uniqueStrings([volume.publisher]) : [],
    companyLabel: '出版社',
    info,
    overview: cleanText(volume.description),
    imageUrl,
    sourceUrl,
  };
}

/** 按书名搜索 Google Books */
export async function searchGoogleBooks(query) {
  const text = cleanText(query);
  if (!text) return [];

  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', `intitle:"${text.replace(/"/g, '')}"`);
  url.searchParams.set('maxResults', '5');
  url.searchParams.set('printType', 'books');

  const apiKey = envValue('GOOGLE_BOOKS_API_KEY');
  if (apiKey) url.searchParams.set('key', apiKey);

  const data = await fetchJson(url.href, {
    headers: { 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' },
  });

  if (data.error) {
    throw new BeanError(
      `Google Books 请求失败：${data.error.message ?? data.error.code ?? '未知错误'}${
        !apiKey ? '。可以尝试在 .env 里配置 GOOGLE_BOOKS_API_KEY。' : ''
      }`,
    );
  }

  return (data.items ?? [])
    .map((item) => {
      const volume = item.volumeInfo ?? {};
      const title = cleanText([volume.title, volume.subtitle].filter(Boolean).join('：'));
      if (!title) return null;

      const imageUrl = (
        volume.imageLinks?.thumbnail ??
        volume.imageLinks?.smallThumbnail ??
        undefined
      )?.replace(/^http:/, 'https:');

      return {
        source: 'googlebooks',
        sourceLabel: 'Google Books',
        dataId: `googlebooks:${item.id}`,
        rawId: item.id,
        title,
        year: yearFromDate(volume.publishedDate),
        description: [
          uniqueStrings(volume.authors ?? []).join(' / '),
          cleanText(volume.publisher),
          cleanText(volume.publishedDate),
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl,
      };
    })
    .filter(Boolean);
}
