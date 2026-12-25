import type { BeanCategory, BeanSourceKey } from './types';

export interface BeanSourceConfig {
  key: BeanSourceKey;
  label: string;
  /** 这些来源允许出现在哪些分类里 */
  categories: BeanCategory[];
}

/** 每个来源的 dataId 前缀、显示名和可用分类 */
export const BEAN_SOURCES: BeanSourceConfig[] = [
  { key: 'imdb', label: 'IMDb', categories: ['movie', 'tv'] },
  { key: 'googlebooks', label: 'Google Books', categories: ['book'] },
  { key: 'openlibrary', label: 'Open Library', categories: ['book'] },
  { key: 'steam', label: 'Steam', categories: ['game'] },
  { key: 'rawg', label: 'RAWG', categories: ['game'] },
  { key: 'igdb', label: 'IGDB', categories: ['game'] },
  { key: 'netease', label: '网易云音乐', categories: ['album'] },
  { key: 'musicbrainz', label: 'MusicBrainz', categories: ['album', 'show'] },
  { key: 'web', label: '百度搜索', categories: ['show'] },
  {
    key: 'manual',
    label: '手动',
    categories: ['movie', 'tv', 'book', 'game', 'show', 'album'],
  },
];

export const BEAN_SOURCE_MAP = Object.fromEntries(
  BEAN_SOURCES.map((source) => [source.key, source]),
) as Record<BeanSourceKey, BeanSourceConfig>;

/** 从 `来源:原始ID` 里拆出 source 和原始 ID；格式不对返回 null */
export function parseBeanDataId(dataId: string): { source: BeanSourceKey; rawId: string } | null {
  const colon = dataId.indexOf(':');
  if (colon <= 0 || colon === dataId.length - 1) return null;

  const source = dataId.slice(0, colon).toLowerCase() as BeanSourceKey;
  if (!BEAN_SOURCE_MAP[source]) return null;

  return { source, rawId: dataId.slice(colon + 1) };
}

export function getBeanSourceLabel(dataId: string): string {
  const colon = dataId.indexOf(':');
  if (colon <= 0) return '未知来源';

  const source = dataId.slice(0, colon).toLowerCase() as BeanSourceKey;
  return BEAN_SOURCE_MAP[source]?.label ?? '未知来源';
}
