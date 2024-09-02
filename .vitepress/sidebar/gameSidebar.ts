import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '关于：XT 的游戏房',
        link: 'about',
    },
    {
        text: '我的游戏设备',
        link: 'devices',
    },
    {
        text: '我的游戏历程',
        link: 'history',
    },
    {
        text: '茶杯头 Cuphead Wiki',
        collapsed: true,
        items: [
            { text: '首页', link: 'cuphead/index/' },
            { text: '写在最开始', link: 'cuphead/about/' },
            { text: '全成就列表', link: 'cuphead/awards/' },
            { text: '游戏世界地图', link: 'cuphead/map/' },
            { text: '全金币位置', link: 'cuphead/coin/' },
            { text: '游戏基本机制', collapsed: false, items: [
                { text: '基本操作', link: 'cuphead/base/baseControl' },
                { text: '角色', link: 'cuphead/base/characters/' },
                { text: '武器和子弹', link: 'cuphead/base/weapons/' },
                { text: '必杀技', link: '' },
                { text: '护符', link: '' },
                { text: '评分', link: 'cuphead/base/score/' },
            ]},
            { text: '游戏隐藏元素', collapsed: false, items: [
                { text: '游戏基弥：生命值翻倍', link: '' },
                { text: '简约版背景音乐', link: '' },
                { text: '圣杯小姐的白色长裙', link: '' },
                { text: '画面滤镜', link: '' },
                { text: '隐藏金币', link: 'cuphead/coin/' },
            ]},
            { text: '全流程攻略', collapsed: false, items: [
                { text: '📌 一号墨池岛', collapsed: false, items: [
                    { text: '水壶爷爷的教程', link: 'cuphead/boss/cattle/' },
                    { text: '蔬菜三人组：植物恐慌', link: 'cuphead/boss/vegetables/' },
                    { text: '利比和呱呱：夜总会之灾', link: 'cuphead/boss/frog/' },
                    { text: '陵墓 1', link: 'cuphead/boss/tomb1/' },
                    { text: '伟大的古比：淤泥的诡计', link: 'cuphead/boss/slime/' },
                    { text: '康乃馨·卡格尼：花之怒', link: 'cuphead/boss/flower/' },
                    { text: '希尔达博格：齐柏林的威胁', link: 'cuphead/boss/plane/' },
                    { text: '罪恶森林', link: 'cuphead/boss/forest/' },
                    { text: '大闹树梢', link: 'cuphead/boss/undertree/' },
                ]},
                { text: '📌 二号墨池岛', collapsed: false, items: [
                    { text: '冯·邦邦 男爵夫人：糖果之地', link: 'cuphead/boss/van_bonbon/' },
                    { text: '神灵基弥：金字塔危机', link: 'cuphead/boss/gimi/' },
                    { text: '游乐场狂欢', link: 'cuphead/boss/playground/' },
                    { text: '秃鹰瓦利：大鸟笼激战', link: 'cuphead/boss/bird/' },
                    { text: '陵墓 2', link: 'cuphead/boss/tomb2/' },
                    { text: '恐怖火龙：火焰之旅', link: 'cuphead/boss/dragon/' },
                    { text: '小丑贝比：嘉年华骚乱', link: 'cuphead/boss/clown/' },
                    { text: '疲惫的马戏团', link: 'cuphead/boss/circus/' },
                ]},
                { text: '📌 三号墨池岛', collapsed: false, items: [
                    { text: '蜂后：蜂巢先驱', link: 'cuphead/boss/queen_bee/' },
                    { text: '崎岖的山脊', link: 'cuphead/boss/mountain/' },
                    { text: '卡尔博士的机器人：垃圾场之舞', link: 'cuphead/boss/robot/' },
                    { text: '沃纳·沃曼：老鼠军团', link: 'cuphead/boss/mouse/' },
                    { text: '陵墓 3', link: 'cuphead/boss/tomb3/' },
                    { text: '黑胡子船长：持枪抢劫', link: 'cuphead/boss/captain/' },
                    { text: '危险的桥墩', link: 'cuphead/boss/danger_bridge/' },
                    { text: '卡拉玛丽亚：大闹公海', link: 'cuphead/boss/maria/' },
                    { text: '莎莉舞台剧：戏剧狂热', link: 'cuphead/boss/sally/' },
                    { text: '幽灵特快：铁路之怒', link: 'cuphead/boss/ghost_train/' },
                ]},
                { text: '📌 墨池地狱', collapsed: false, items: [
                    { text: '骰子王：孤注一掷', link: 'cuphead/boss/dialect/' },
                    { text: '魔鬼：天翻地覆', link: 'cuphead/boss/devil/' },
                ]},
                { text: '📌 四号墨池岛', collapsed: false, items: [
                    { text: '月光贪杯虫：走私贩子布吉舞', link: 'cuphead/boss/worms/' },
                    { text: '埃斯特·温彻斯特：喧嚣正午', link: 'cuphead/boss/cow/' },
                    { text: '汪牌飞行队：空中斗狗', link: 'cuphead/boss/dogs/' },
                    { text: '莫提魔·玄冰：玄冰教大战', link: 'cuphead/boss/ice/' },
                    { text: '巨人格林斯通：无路可退', link: 'cuphead/boss/huge/' },
                    { text: '王堡', link: 'cuphead/boss/castle/' },
                    { text: '盐大厨：终极大餐', link: 'cuphead/boss/salt/' },
                    { text: '破碎遗物，无上神力，天使与魔鬼', link: 'cuphead/boss/angle_devil/' },
                ]},
                { text: '成就查漏补缺', link: 'cuphead/awards/others' },
            ]},
        ]
    },
    {
        text: '崩坏：星穹铁道',
        collapsed: false,
        items: [
            {
                text: '关于：《崩坏：星穹铁道》成就',
                link: 'sr/index'
            },
            {
                text: '成就列表',
                link: 'sr/awards/list',
            }
        ]
    },
    {
        text: '游戏 ROM 收藏',
        link: 'gamerom/'
    },
    {
        text: '黑神话：悟空',
        collapsed: false,
        items: [
            {
                text: '关于',
                link: 'wukong/about.md'
            },
            {
                text: '关卡',
                link: ''
            },
            {
                text: '物品和道具',
                link: ''
            },
            {
                text: 'NPC 和 Boss',
                link: ''
            },
            {
                text: '成就和白金奖杯',
                link: 'wukong/award/index.md'
            },
        ]
    }
]

export default sidebar