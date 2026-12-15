import type { BeanRecord } from '../types';

/**
 * 游戏记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索 Steam / RAWG（配置了 Twitch 凭据时再加 IGDB）
 * 候选、在终端确认，并把解析出的 dataId 写进 resolved.json。
 * date 可以写时间点，也可以写成 ['开始', '结束'] 起止时间。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  {
    title: 'Resident Evil 9',
    date: '2026/7/26 拿了白金',
    note: '2026/7/26',
    rating: 8.5,
    review: '情怀拉满，这也是我第一部真正参与进来的生化危机正篇。',
  },
];

export default records;
