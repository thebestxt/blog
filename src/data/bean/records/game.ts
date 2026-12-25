import type { BeanRecord } from '../types';

/**
 * 游戏记录。
 *
 * 只填 title，运行 bean:fetch 时会搜索 Steam / RAWG（配置了 Twitch 凭据时再加 IGDB）
 * 候选、在终端确认，并把解析出的 dataId 写进 resolved.json。
 * date 可以写时间点，也可以写成 ['开始', '结束'] 起止时间。
 * keywords 是搜索别名数组（例如中文名搜不到时填英文名），页面仍显示 title。
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  {
    title: 'Resident Evil 9',
    keywords: ['Resident Evil Requiem'],
    review: '真正意义上我第一部加入进来的生化危机正篇故事。看到年老的里昂真的心酸，但看到格蕾丝又觉得新生代也不错。',
    date: '2026/7/26',
    note: '2026/7/26 拿了白金',
    rating: 8.5,
  },
  {
    title: '异度之刃 2',
    keywords: ['Xenoblade 2'],
    date: '2019/2/1',
    note: '2020/2/1 二刷，2022/1/3 三刷',
    rating: 10,
    review: '本世纪我所经历的最美好的故事。“终于，少年遇见了少女。”',
  },
  {
    title: '塞尔达传说：旷野之息',
    keywords: ['legends of zelda: breath of wild'],
    date: '2017/11/26',
    note: '',
    rating: 10,
    review: '我的第一部塞尔达，我的 Switch 的第一部游戏',
  },
  {
    title: '超级马力欧：奥德赛',
    keywords: ['Super Mario Odyssey'],
    date: '2017/11/26',
    note: '',
    rating: 9.5,
    review: '市长唱歌给我哭完了',
  },
  {
    title: '胡闹厨房',
    keywords: ['overcooked'],
    date: '2020/07/27',
    note: '',
    rating: 8.5,
    review: '我等他们制作组给我发结婚证呢',
  },
  {
    title: '超级马力欧派对',
    keywords: ['Super Mario Party'],
    date: '2021/02/18',
    note: '',
    rating: 8.5,
    review: '我要赢二狗',
  },
  {
    title: '茶杯头',
    keywords: ['cuphead'],
    date: '2019/10/23',
    note: '2023 年 9 月拿了白金并写了攻略',
    rating: 10,
    review: '起初是喜欢画风买的，但一直没玩进去。后来突然 Get 到了，拿了白金还写了攻略。',
  },
  {
    title: '哈迪斯',
    keywords: ['hades'],
    date: '2024/02/18',
    note: '',
    rating: 8.5,
    review: '肉鸽 + 格斗真是太痛快了。而且文本量惊人，让人感觉物超所值。',
  },
  {
    title: '死亡细胞',
    keywords: ['dead cells'],
    date: '2025/06/30',
    note: '',
    rating: 8.5,
    review: '横版格斗肉鸽闯关，还有恶魔城联动，我终于在主机上玩到 DNF 了！',
  },
  {
    title: '双人成行',
    keywords: ['it takes 2'],
    date: '2021/04/03',
    note: '',
    rating: 10,
    review: '本世代最好的双人合作游戏',
  },
  {
    title: '蔚蓝',
    keywords: ['Celeste'],
    date: '2018/02/03',
    note: '',
    rating: 9,
    review: '这座山给了我勇气',
  },
  {
    title: '小丑牌',
    keywords: ['Balatro'],
    date: '2024/11/21',
    note: '',
    rating: 9,
    review: '我就说肉鸽加到哪都好玩，关键是会不会加',
  },
  {
    title: '双影奇境',
    keywords: ['Split fiction'],
    date: '2025/07/12',
    note: '',
    rating: 9,
    review: '我要做 hazelight 一辈子的粉丝！',
  },
  {
    title: '瑞奇与叮当：时空跳转',
    keywords: ['Ratchet & Clank: Rift Apart'],
    date: '2023/05/28',
    note: '',
    rating: 7.5,
    review: '好莱坞动画大电影一样的游戏',
  },
  {
    title: '生化危机4 重制版',
    keywords: ['Resident Evil 4'],
    date: '2023/06/17',
    note: '',
    rating: 10,
    review: '2005 的 RE4 曾是生化危机中我最喜欢的一部，超越 RE4 的是 18 年后的重制版。',
  },
  {
    title: '黑神话：悟空',
    keywords: ['Black Myth Wukong'],
    date: '2024/08/22',
    note: '',
    rating: 8,
    review: '我要追随大圣，我要成为大圣',
  },
  {
    title: '寂静岭f',
    keywords: ['Silent Hill f'],
    date: '2025/12/27',
    note: '',
    rating: 8,
    review: '终于有我能玩的寂静岭了',
  },
];

export default records;
