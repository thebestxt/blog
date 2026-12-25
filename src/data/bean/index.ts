import { BEAN_CATEGORIES } from './categories';
import albumRecords from './records/album';
import bookRecords from './records/book';
import gameRecords from './records/game';
import movieRecords from './records/movie';
import showRecords from './records/show';
import tvRecords from './records/tv';
import resolvedIds from './resolved.json';
import { getBeanSourceLabel } from './sources';
import type { BeanCategory, BeanRecord, BeanResolvedIds, BeanWork } from './types';
import albumWorks from './works/album.json';
import bookWorks from './works/book.json';
import gameWorks from './works/game.json';
import movieWorks from './works/movie.json';
import showWorks from './works/show.json';
import tvWorks from './works/tv.json';

export interface BeanItem extends Omit<BeanRecord, 'work'> {
  category: BeanCategory;
  categoryLabel: string;
  dateLabel: string;
  sourceLabel: string;
  work?: BeanWork;
}

const recordsByCategory: Record<BeanCategory, BeanRecord[]> = {
  movie: movieRecords,
  tv: tvRecords,
  book: bookRecords,
  game: gameRecords,
  show: showRecords,
  album: albumRecords,
};

const worksByCategory: Record<BeanCategory, BeanWork[]> = {
  movie: movieWorks as BeanWork[],
  tv: tvWorks as BeanWork[],
  book: bookWorks as BeanWork[],
  game: gameWorks as BeanWork[],
  show: showWorks as BeanWork[],
  album: albumWorks as BeanWork[],
};

const resolvedByCategory = resolvedIds as BeanResolvedIds;

function cleanTitle(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  return text || undefined;
}

/** 页面合并时同样先认 title，再认 keywords 里的别名映射 */
function findResolvedDataId(
  resolvedTitles: Record<string, string>,
  title: string | undefined,
  keywords: unknown,
) {
  if (title) {
    const mapped = cleanTitle(resolvedTitles[title]);
    if (mapped) return mapped;
  }

  if (Array.isArray(keywords)) {
    for (const keyword of keywords) {
      const mapped = keyword ? cleanTitle(resolvedTitles[keyword]) : undefined;
      if (mapped) return mapped;
    }
  }

  return undefined;
}

/** 排序使用结束时间；只有单个时间点时就是那个时间 */
function sortDate(value: BeanRecord['date']) {
  if (Array.isArray(value)) return value[1] || value[0] || '';
  return value ?? '';
}

/**
 * 把六个分类的手写记录和抓取结果合并成页面使用的列表。
 * 有手写 work 的记录（manual:）优先用手写信息。
 */
export function getAllBeanItems(): BeanItem[] {
  return BEAN_CATEGORIES.flatMap((category) => {
    const works = new Map(worksByCategory[category.key].map((work) => [work.dataId, work]));
    const resolvedTitles = resolvedByCategory[category.key] ?? {};

    return recordsByCategory[category.key].map((record) => {
      const { work: manualWork, ...mine } = record;
      const title = cleanTitle(record.title);
      const dataId =
        cleanTitle(record.dataId) ?? findResolvedDataId(resolvedTitles, title, record.keywords);
      const work = manualWork
        ? {
            ...manualWork,
            dataId: dataId ?? `manual:${category.key}:${title ?? 'untitled'}`,
          }
        : dataId
          ? works.get(dataId)
          : undefined;

      const sourceLabel = dataId
        ? getBeanSourceLabel(dataId)
        : manualWork || record.done
          ? '手动'
          : '待解析';

      return {
        ...mine,
        title,
        dataId,
        category: category.key,
        categoryLabel: category.label,
        dateLabel: category.dateLabel,
        sourceLabel,
        work,
      };
    });
  }).sort((a, b) => sortDate(b.date).localeCompare(sortDate(a.date)));
}
