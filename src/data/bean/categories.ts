import type { BeanCategory } from './types';

export interface BeanCategoryConfig {
  key: BeanCategory;
  label: string;
  /** 记录里的 date 在页面上的说法 */
  dateLabel: string;
}

/** 分类顺序也是页面 tab 的顺序 */
export const BEAN_CATEGORIES: BeanCategoryConfig[] = [
  { key: 'movie', label: '电影', dateLabel: '观看于' },
  { key: 'tv', label: '电视剧', dateLabel: '观看于' },
  { key: 'book', label: '书', dateLabel: '阅读于' },
  { key: 'game', label: '游戏', dateLabel: '游玩于' },
  { key: 'show', label: '演出', dateLabel: '观演于' },
  { key: 'album', label: '音乐专辑', dateLabel: '收听于' },
];

export const findBeanCategory = (key: string) => BEAN_CATEGORIES.find((item) => item.key === key);
