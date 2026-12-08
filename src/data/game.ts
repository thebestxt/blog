/**
 * 游戏房的分区配置。
 */
import type { DocProject } from './documents';

export const gameGuides: DocProject[] = [
  {
    slug: 'cuphead',
    title: '茶杯头 Cuphead Wiki',
    summary: '全成就全金币攻略',
    icon: '☕',
    status: 'done',
    entry: '/game/cuphead/about/',
    nav: [
    {
        "title": "首页",
        "href": "/game/cuphead/"
    },
    {
        "title": "写在最开始",
        "href": "/game/cuphead/about/"
    },
    {
        "title": "全成就列表",
        "href": "/game/cuphead/awards/"
    },
    {
        "title": "游戏世界地图",
        "href": "/game/cuphead/map/"
    },
    {
        "title": "全金币位置",
        "href": "/game/cuphead/coin/"
    },
    {
        "title": "游戏基本机制",
        "items": [
            {
                "title": "基本操作",
                "href": "/game/cuphead/base/basecontrol/"
            },
            {
                "title": "角色",
                "href": "/game/cuphead/base/characters/"
            },
            {
                "title": "武器和子弹",
                "href": "/game/cuphead/base/weapons/"
            },
            {
                "title": "必杀技"
            },
            {
                "title": "护符"
            },
            {
                "title": "评分",
                "href": "/game/cuphead/base/score/"
            }
        ]
    },
    {
        "title": "游戏隐藏元素",
        "items": [
            {
                "title": "游戏基弥：生命值翻倍"
            },
            {
                "title": "简约版背景音乐"
            },
            {
                "title": "圣杯小姐的白色长裙"
            },
            {
                "title": "画面滤镜"
            },
            {
                "title": "隐藏金币",
                "href": "/game/cuphead/coin/"
            }
        ]
    },
    {
        "title": "全流程攻略",
        "items": [
            {
                "title": "📌 一号墨池岛",
                "items": [
                    {
                        "title": "水壶爷爷的教程",
                        "href": "/game/cuphead/boss/cattle/"
                    },
                    {
                        "title": "蔬菜三人组：植物恐慌",
                        "href": "/game/cuphead/boss/vegetables/"
                    },
                    {
                        "title": "利比和呱呱：夜总会之灾",
                        "href": "/game/cuphead/boss/frog/"
                    },
                    {
                        "title": "陵墓 1",
                        "href": "/game/cuphead/boss/tomb1/"
                    },
                    {
                        "title": "伟大的古比：淤泥的诡计",
                        "href": "/game/cuphead/boss/slime/"
                    },
                    {
                        "title": "康乃馨·卡格尼：花之怒",
                        "href": "/game/cuphead/boss/flower/"
                    },
                    {
                        "title": "希尔达博格：齐柏林的威胁",
                        "href": "/game/cuphead/boss/plane/"
                    },
                    {
                        "title": "罪恶森林",
                        "href": "/game/cuphead/boss/forest/"
                    },
                    {
                        "title": "大闹树梢",
                        "href": "/game/cuphead/boss/undertree/"
                    }
                ]
            },
            {
                "title": "📌 二号墨池岛",
                "items": [
                    {
                        "title": "冯·邦邦 男爵夫人：糖果之地",
                        "href": "/game/cuphead/boss/van_bonbon/"
                    },
                    {
                        "title": "神灵基弥：金字塔危机",
                        "href": "/game/cuphead/boss/gimi/"
                    },
                    {
                        "title": "游乐场狂欢",
                        "href": "/game/cuphead/boss/playground/"
                    },
                    {
                        "title": "秃鹰瓦利：大鸟笼激战",
                        "href": "/game/cuphead/boss/bird/"
                    },
                    {
                        "title": "陵墓 2",
                        "href": "/game/cuphead/boss/tomb2/"
                    },
                    {
                        "title": "恐怖火龙：火焰之旅",
                        "href": "/game/cuphead/boss/dragon/"
                    },
                    {
                        "title": "小丑贝比：嘉年华骚乱",
                        "href": "/game/cuphead/boss/clown/"
                    },
                    {
                        "title": "疲惫的马戏团",
                        "href": "/game/cuphead/boss/circus/"
                    }
                ]
            },
            {
                "title": "📌 三号墨池岛",
                "items": [
                    {
                        "title": "蜂后：蜂巢先驱",
                        "href": "/game/cuphead/boss/queen_bee/"
                    },
                    {
                        "title": "崎岖的山脊",
                        "href": "/game/cuphead/boss/mountain/"
                    },
                    {
                        "title": "卡尔博士的机器人：垃圾场之舞",
                        "href": "/game/cuphead/boss/robot/"
                    },
                    {
                        "title": "沃纳·沃曼：老鼠军团",
                        "href": "/game/cuphead/boss/mouse/"
                    },
                    {
                        "title": "陵墓 3",
                        "href": "/game/cuphead/boss/tomb3/"
                    },
                    {
                        "title": "黑胡子船长：持枪抢劫",
                        "href": "/game/cuphead/boss/captain/"
                    },
                    {
                        "title": "危险的桥墩",
                        "href": "/game/cuphead/boss/danger_bridge/"
                    },
                    {
                        "title": "卡拉玛丽亚：大闹公海",
                        "href": "/game/cuphead/boss/maria/"
                    },
                    {
                        "title": "莎莉舞台剧：戏剧狂热",
                        "href": "/game/cuphead/boss/sally/"
                    },
                    {
                        "title": "幽灵特快：铁路之怒",
                        "href": "/game/cuphead/boss/ghost_train/"
                    }
                ]
            },
            {
                "title": "📌 墨池地狱",
                "items": [
                    {
                        "title": "骰子王：孤注一掷",
                        "href": "/game/cuphead/boss/dialect/"
                    },
                    {
                        "title": "魔鬼：天翻地覆",
                        "href": "/game/cuphead/boss/devil/"
                    }
                ]
            },
            {
                "title": "📌 四号墨池岛",
                "items": [
                    {
                        "title": "月光贪杯虫：走私贩子布吉舞",
                        "href": "/game/cuphead/boss/worms/"
                    },
                    {
                        "title": "埃斯特·温彻斯特：喧嚣正午",
                        "href": "/game/cuphead/boss/cow/"
                    },
                    {
                        "title": "汪牌飞行队：空中斗狗",
                        "href": "/game/cuphead/boss/dogs/"
                    },
                    {
                        "title": "莫提魔·玄冰：玄冰教大战",
                        "href": "/game/cuphead/boss/ice/"
                    },
                    {
                        "title": "巨人格林斯通：无路可退",
                        "href": "/game/cuphead/boss/huge/"
                    },
                    {
                        "title": "王堡",
                        "href": "/game/cuphead/boss/castle/"
                    },
                    {
                        "title": "盐大厨：终极大餐",
                        "href": "/game/cuphead/boss/salt/"
                    },
                    {
                        "title": "破碎遗物，无上神力，天使与魔鬼",
                        "href": "/game/cuphead/boss/angle_devil/"
                    }
                ]
            },
            {
                "title": "成就查漏补缺",
                "href": "/game/cuphead/awards/others/"
            }
        ]
    }
],
  },
  {
    slug: 'wukong',
    title: '黑神话·悟空 图鉴',
    summary: '',
    icon: '🐒',
    status: 'done',
    entry: '/game/wukong/',
    nav: [
    {
        "title": "关于：黑神话悟空 全图鉴",
        "href": "/game/wukong/"
    },
    {
        "title": "白金奖杯 全图鉴",
        "href": "/game/wukong/award/"
    },
    {
        "title": "成就 PlayStation 版",
        "href": "/game/wukong/award_ps/"
    },
    {
        "title": "影神图",
        "href": "/game/wukong/namebook/"
    },
    {
        "title": "珍玩",
        "href": "/game/wukong/rubys/"
    },
    {
        "title": "武器",
        "href": "/game/wukong/weapons/"
    },
    {
        "title": "防具",
        "href": "/game/wukong/armors/"
    },
    {
        "title": "法宝",
        "href": "/game/wukong/babys/"
    },
    {
        "title": "变化",
        "href": "/game/wukong/changes/"
    },
    {
        "title": "精魄",
        "href": "/game/wukong/sprites/"
    },
    {
        "title": "葫芦、酒、泡酒物",
        "href": "/game/wukong/wines/"
    },
    {
        "title": "重要物事",
        "href": "/game/wukong/importants/"
    },
    {
        "title": "法术",
        "href": "/game/wukong/magics/"
    },
    {
        "title": "丹方",
        "href": "/game/wukong/medicine_design/"
    },
    {
        "title": "种子",
        "href": "/game/wukong/seeds/"
    },
    {
        "title": "材料",
        "href": "/game/wukong/metals/"
    }
],
  },
  {
    slug: 'contra',
    title: '魂斗罗：铁血兵团',
    summary: '',
    icon: '🔫',
    status: 'done',
    entry: '/game/contra/',
  },
  {
    slug: 'hades',
    title: '哈迪斯 II',
    summary: '',
    icon: '🕯️',
    status: 'done',
    entry: '/game/hades/intro/',
  },
  {
    slug: 'bluedoor',
    title: '蓝门游戏厅',
    summary: '',
    icon: '🚪',
    status: 'done',
    entry: 'https://bluedoor.games',
    external: true,
  },
];

export const findGameGuide = (slug: string) => gameGuides.find((item) => item.slug === slug);
