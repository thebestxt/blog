import { searchGoogleBooks } from './providers/googlebooks.mjs';
import { searchIgdb } from './providers/igdb.mjs';
import { searchImdb } from './providers/imdb.mjs';
import { searchMusicBrainz, searchMusicBrainzEvents } from './providers/musicbrainz.mjs';
import { searchNetease } from './providers/netease.mjs';
import { searchOpenLibrary } from './providers/openlibrary.mjs';
import { searchRawg } from './providers/rawg.mjs';
import { searchSteam } from './providers/steam.mjs';
import { searchWeb } from './providers/web.mjs';
import { envValue } from './lib.mjs';

const SEARCHERS = {
  movie: [{ label: 'TMDB', search: (query) => searchImdb(query, 'movie') }],
  tv: [{ label: 'TMDB', search: (query) => searchImdb(query, 'tv') }],
  book: [
    { label: 'Google Books', search: searchGoogleBooks },
    { label: 'Open Library', search: searchOpenLibrary },
  ],
  game: [
    { label: 'Steam', search: searchSteam },
    { label: 'RAWG', search: searchRawg },
    ...(envValue('IGDB_CLIENT_ID') && envValue('IGDB_CLIENT_SECRET')
      ? [{ label: 'IGDB', search: searchIgdb }]
      : []),
  ],
  show: [
    { label: '百度搜索', search: searchWeb },
    { label: 'MusicBrainz', search: searchMusicBrainzEvents },
  ],
  album: [
    { label: '网易云音乐', search: searchNetease },
    { label: 'MusicBrainz', search: searchMusicBrainz },
  ],
};

/**
 * 按分类跨数据源搜索作品名。
 * queryOrQueries 可以是单个字符串，也可以是 [作品名, ...keywords] 数组；
 * 每个查询都会交给该分类的所有数据源，结果按 dataId 去重。
 * 一个源或一个查询失败不影响其他结果；返回候选和失败提示。
 */
export async function searchCandidates(category, queryOrQueries) {
  const queries = (Array.isArray(queryOrQueries) ? queryOrQueries : [queryOrQueries])
    .map((query) => String(query ?? '').trim())
    .filter(Boolean);
  const uniqueQueries = [...new Set(queries)];
  const searchers = SEARCHERS[category] ?? [];
  if (searchers.length === 0 || uniqueQueries.length === 0) {
    return { candidates: [], warnings: [] };
  }

  const candidates = [];
  const warnings = [];
  const seen = new Set();

  for (const query of uniqueQueries) {
    const results = await Promise.allSettled(searchers.map((searcher) => searcher.search(query)));
    results.forEach((result, index) => {
      const searcher = searchers[index];
      if (result.status === 'fulfilled') {
        for (const candidate of result.value ?? []) {
          if (!candidate || !candidate.title) continue;
          const key =
            candidate.dataId ??
            `${candidate.sourceLabel}:${candidate.title}:${candidate.year ?? ''}:${candidate.description ?? ''}`;
          if (seen.has(key)) continue;
          seen.add(key);
          candidates.push({ ...candidate, matchedQuery: query });
        }
      } else {
        warnings.push(
          `${searcher.label}${uniqueQueries.length > 1 ? `（${query}）` : ''}：` +
            `${result.reason?.message ?? result.reason}`,
        );
      }
    });
  }

  return { candidates, warnings: [...new Set(warnings)] };
}

export function formatCandidateLabel(candidate) {
  const year = candidate.year ? ` (${candidate.year})` : '';
  return `[${candidate.sourceLabel}] ${candidate.title}${year}`;
}
