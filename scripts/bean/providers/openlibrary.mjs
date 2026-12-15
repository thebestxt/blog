import { BeanError, cleanText, fetchJson, uniqueStrings, yearFromDate } from '../lib.mjs';

function descriptionText(description) {
  if (typeof description === 'string') return cleanText(description);
  if (description && typeof description === 'object') return cleanText(description.value);
  return undefined;
}

function coverUrl(covers) {
  const coverId = Array.isArray(covers) ? covers[0] : undefined;
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : undefined;
}

async function authorNames(authors) {
  const names = [];

  for (const role of authors ?? []) {
    const key = role?.author?.key ?? role?.key;
    if (!key) {
      if (role?.name) names.push(role.name);
      continue;
    }

    try {
      const author = await fetchJson(`https://openlibrary.org${key}.json`);
      if (author.name) names.push(author.name);
    } catch {
      // 单个作者信息拉不到不影响整本书
    }
  }

  return uniqueStrings(names);
}

async function fetchEdition(rawId) {
  const [edition, booksData] = await Promise.all([
    fetchJson(`https://openlibrary.org/books/${encodeURIComponent(rawId)}.json`),
    fetchJson(
      `https://openlibrary.org/api/books?bibkeys=${encodeURIComponent(`OLID:${rawId}`)}&format=json&jscmd=data`,
    ).catch(() => ({})),
  ]);

  const book = booksData[`OLID:${rawId}`];
  if (!edition.title && !book?.title) {
    throw new BeanError(`Open Library 没有找到 edition：${rawId}`);
  }

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  const identifiers = book?.identifiers ?? edition.identifiers ?? {};
  const isbn =
    identifiers.isbn_13?.[0] ?? identifiers.isbn_10?.[0] ?? edition.isbn_13 ?? edition.isbn_10;

  addInfo(
    '作者',
    (book?.authors ?? []).map((author) => author.name),
  );
  const pageCount = edition.number_of_pages ?? book?.number_of_pages;
  addInfo('页数', pageCount ? `${pageCount} 页` : undefined);
  addInfo('出版日期', edition.publish_date ?? book?.publish_date);
  addInfo('ISBN', isbn);
  addInfo(
    '出版地',
    (book?.publish_places ?? []).map((place) => place.name),
  );

  return {
    title: cleanText(edition.title ?? book?.title),
    year: yearFromDate(edition.publish_date ?? book?.publish_date),
    company: uniqueStrings(
      (edition.publishers ?? book?.publishers ?? []).map((publisher) =>
        typeof publisher === 'string' ? publisher : publisher.name,
      ),
    ),
    companyLabel: '出版社',
    info,
    overview: descriptionText(edition.description),
    imageUrl: coverUrl(edition.covers) ?? book?.cover?.large ?? book?.cover?.medium,
    sourceUrl: `https://openlibrary.org/books/${encodeURIComponent(rawId)}`,
  };
}

async function fetchWork(rawId) {
  const work = await fetchJson(`https://openlibrary.org/works/${encodeURIComponent(rawId)}.json`);
  if (!work.title) {
    throw new BeanError(`Open Library 没有找到 work：${rawId}`);
  }

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('作者', await authorNames(work.authors));
  addInfo('首次出版', work.first_publish_date);
  addInfo('题材', (work.subjects ?? []).slice(0, 8));

  return {
    title: cleanText(work.title),
    year: yearFromDate(work.first_publish_date),
    company: [],
    companyLabel: '出版社',
    info,
    overview: descriptionText(work.description),
    imageUrl: coverUrl(work.covers),
    sourceUrl: `https://openlibrary.org/works/${encodeURIComponent(rawId)}`,
  };
}

/** 书用 Open Library 的 edition ID（OL...M）或 work ID（OL...W） */
export async function fetchOpenLibrary(rawId) {
  return /W$/.test(rawId) ? fetchWork(rawId) : fetchEdition(rawId);
}

/** 按书名搜索 Open Library（返回 work ID） */
export async function searchOpenLibrary(query) {
  const text = cleanText(query);
  if (!text) return [];

  const url = new URL('https://openlibrary.org/search.json');
  url.searchParams.set('title', text);
  url.searchParams.set('limit', '5');

  const data = await fetchJson(url.href);
  return (data.docs ?? [])
    .map((doc) => {
      const rawId = doc.key?.split('/').pop();
      const title = cleanText(doc.title);
      if (!rawId || !title) return null;

      return {
        source: 'openlibrary',
        sourceLabel: 'Open Library',
        dataId: `openlibrary:${rawId}`,
        rawId,
        title,
        year: doc.first_publish_year,
        description: [
          uniqueStrings(doc.author_name ?? []).join(' / '),
          doc.first_publish_year ? String(doc.first_publish_year) : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: doc.cover_i
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
          : undefined,
      };
    })
    .filter(Boolean);
}
