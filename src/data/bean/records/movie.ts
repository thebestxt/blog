import type { BeanRecord } from '../types';

/**
 * 电影记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索候选、在终端确认，并把解析出的
 * IMDb ID 写进 resolved.json。也可以直接写 dataId: 'imdb:tt...'。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  {
    title: '什么意思夫妇',
    date: '2026-12-11',
    note: '',
    rating: 7,
    review: '穿插在基本演绎法中间，当甜品看的。沈春阳第一次当导演，这个水平真的可以了。',
  },
  {
    title: '生化危机爆发夜',
    date: '',
    note: '',
    rating: 8.5,
    review: '目前来看最适合老粉丝和新粉丝的生化危机电影',
  },
];

export default records;
