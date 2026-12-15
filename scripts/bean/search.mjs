import { searchGoogleBooks } from './providers/googlebooks.mjs';
import { searchIgdb } from './providers/igdb.mjs';
import { searchImdb } from './providers/imdb.mjs';
import { searchMusicBrainz } from './providers/musicbrainz.mjs';
import { searchNetease } from './providers/netease.mjs';
import { searchOpenLibrary } from './providers/openlibrary.mjs';
import { searchRawg } from './providers/rawg.mjs';
import { searchSteam } from './providers/steam.mjs';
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
  show: [],
  album: [
    { label: '网易云音乐', search: searchNetease },
    { label: 'MusicBrainz', search: searchMusicBrainz },
  ],
};

/**
 * 按分类跨数据源搜索作品名。
 * 一个源失败不影响其他源；返回候选和失败提示。
 */
export async function searchCandidates(category, query) {
  const searchers = SEARCHERS[category] ?? [];
  if (searchers.length === 0) {
    return { candidates: [], warnings: [] };
  }

  const results = await Promise.allSettled(searchers.map((searcher) => searcher.search(query)));
  const candidates = [];
  const warnings = [];

  results.forEach((result, index) => {
    const searcher = searchers[index];
    if (result.status === 'fulfilled') {
      candidates.push(...(result.value ?? []));
    } else {
      warnings.push(`${searcher.label}：${result.reason?.message ?? result.reason}`);
    }
  });

  const seen = new Set();
  const uniqueCandidates = [];
  for (const candidate of candidates) {
    if (!candidate || !candidate.title) continue;
    const key =
      candidate.dataId ??
      `${candidate.sourceLabel}:${candidate.title}:${candidate.year ?? ''}:${candidate.description ?? ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }

  return { candidates: uniqueCandidates, warnings };
}

export function formatCandidateLabel(candidate) {
  const year = candidate.year ? ` (${candidate.year})` : '';
  return `[${candidate.sourceLabel}] ${candidate.title}${year}`;
}
