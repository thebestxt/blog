import type { BeanRecord } from '../types';

/**
 * 演出记录。默认用百度网页结果和 MusicBrainz 活动（event）搜索；
 * keywords 可以写“艺人 + 巡演名 + 城市”作为搜索补充。
 * 搜不到时只写 title 和 work，脚本会跳过搜索。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  {
    title: '许嵩「呼吸之野」巡回演唱会 大连站',
    date: '2024-08-04',
    note: '',
    rating: 9,
    review: '<a href="https://thebeeeestxt.cc/afterconcert/"></a>',
    done: true
  },
  {
    title: '2026 陈粒「一粒」十周年巡回演唱会 - 沈阳站',
    date: '2026-08-23',
    note: '',
    rating: 9,
    review: '',
    done: true
  },
  {
    title: '假如明天消失 - 舌头乐队 2020 年新唱片首发巡演 大连站',
    date: '2020-09-27',
    note: '',
    rating: 8,
    review: '',
    done: true
  },
  {
    title: '回春丹春回音乐季「回炉」巡演',
    date: '2021-04-09',
    note: '',
    rating: 8,
    review: '',
    done: true
  },
  {
    title: '橘子海「回暖」2021 春夏巡演 大连站',
    date: '2021-06-11',
    note: '',
    rating: 8,
    review: '',
    done: true
  },
  {
    title: 'deca joins 「路上的风景」2022 巡回演出',
    date: '2022-06-05',
    note: '',
    rating: 8.5,
    review: '',
    done: true
  },
  {
    title: '蛙池 2024 「长命功夫长命做」巡演秋冬季 沈阳站',
    date: '2024-11-14',
    note: '',
    rating: 8.5,
    review: '',
    done: true
  },
  {
    title: '布衣乐队三十周年《为你唱》巡演沈阳站',
    date: '2025-11-09',
    note: '',
    rating: 9.5,
    review: '',
    done: true
  },
  {
    title: '「山高路远」—— 野孩子三十周年巡演 沈阳站',
    date: '2025-11-06',
    note: '',
    rating: 9.5,
    review: '',
    done: true
  },
  {
    title: '布衣乐队《云起时》巡演沈阳站',
    date: '2026-11-11',
    note: '',
    rating: 8,
    review: '',
    done: true
  },
  {
    title: '太阳 —— 左小祖咒音乐生涯 30 周年纪念巡演 沈阳站',
    date: '2025-11-07',
    note: '',
    rating: 8.5,
    review: '',
    done: true
  },
];

export default records;
