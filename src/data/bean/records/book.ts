import type { BeanRecord } from '../types';

/**
 * 书 / 书籍记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索 Google Books / Open Library 候选、
 * 在终端确认，并把解析出的 dataId 写进 resolved.json。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  {
    title: '生死疲劳',
    date: '2013-12-04',
    note: '高三在家看的',
    rating: 9,
    review: '生死疲劳，从贪欲起',
  },
  {
    title: '檀香刑',
    date: '2020-05-18',
    note: '',
    rating: 9,
    review: '',
  },
  {
    title: '24个比利',
    date: '2019-03-19',
    note: '',
    rating: 8,
    review: '',
  },
];

export default records;
