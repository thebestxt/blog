import type { BeanRecord } from '../types';

/**
 * 音乐专辑记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索网易云 / MusicBrainz 候选、在终端确认，
 * 并把解析出的 dataId 写进 resolved.json。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  // {
  //   title: '神的游戏',
  //   date: '2024-06-01',
  //   note: '循环了很多遍',
  //   rating: 9.5,
  //   review: '……',
  // },
];

export default records;
