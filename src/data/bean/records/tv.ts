import type { BeanRecord } from '../types';

/**
 * 电视剧记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索候选、在终端确认，并把解析出的
 * IMDb ID 写进 resolved.json。也可以直接写 dataId: 'imdb:tt...'。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  // {
  //   title: '绝命毒师',
  //   date: '2024-02-01',
  //   note: '在家，用投影仪看完的',
  //   rating: 9,
  //   review: '……',
  // },
  {
    title: '基本演绎法',
    date: ['2026-12-10', '2026-12-15'],
    note: 'S1: 2026/12/15；S2: 2026/12/22；S3: 2026/12/28',
    rating: 10,
    review: '没日没夜的看，真的喜欢这种像瀑布一样的叙事节奏。'
  },
  {
    title: '风骚律师',
    date: '2026-10-11',
    note: '',
    rating: 9.5,
    review: '这个导演真的会讲越来越坏的故事。'
  },
  {
    title: 'Joey',
    date: '2026-11-14',
    note: '时间不一定准',
    rating: 7.5,
    review: ''
  },
  {
    title: '破产姐妹',
    date: '2026-11',
    note: '',
    rating: 8,
    review: ''
  },
  {
    title: '老友记',
    keywords: ['friends'],
    date: '2023 冬',
    note: '',
    rating: 10,
    review: ''
  },
  {
    title: '绝命毒师',
    keywords: ['breaking bad'],
    date: '2023 冬',
    note: '',
    rating: 9.5,
    review: ''
  },
  {
    title: '漫长的季节',
    date: '2023-5-10',
    note: '',
    rating: 20,
    review: '近二十年最好的国产剧'
  },
];

export default records;
