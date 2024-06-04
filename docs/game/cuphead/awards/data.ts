export interface Level {
    level: Number,
    psDescribe: string,
    nsDescribe: string
}

export const levels: {
    [index: string]: Level,
} = {
    level0: {
        level: 0,
        psDescribe: '白金',
        nsDescribe: '',
    },
    level1: {
        level: 1,
        psDescribe: '金',
        nsDescribe: '',
    },
    level2: {
        level: 2,
        psDescribe: '银',
        nsDescribe: '',
    },
    level3: {
        level: 3,
        psDescribe: '铜',
        nsDescribe: '',
    }
}

export interface Award {
    name: String,
    describe: String,
    level: Level,
    url: String
}

export const awards: Award[] = [
    {
        name: '乱作一团',
        url: '/game/cuphead/awards/others#all_award',
        describe: '获得全部成就',
        level: levels.level0
    },
    {
        name: '擒贼擒王',
        url: 'vegetables',
        describe: '击败 1 个 Boss',
        level: levels.level3
    },
    {
        name: '公园漫步',
        url: 'plane',
        describe: '击败 1 岛全部 Boss',
        level: levels.level2
    },
    {
        name: '游乐场一日游',
        url: 'clown',
        describe: '击败 2 岛全部 Boss',
        level: levels.level2
    },
    {
        name: '市区之旅',
        url: 'ghost_train',
        describe: '击败 3 岛全部 Boss',
        level: levels.level2
    },
    {
        name: '赌场之夜',
        url: 'dialect',
        describe: '完成赌场',
        level: levels.level2
    },
    {
        name: '罪有应得',
        url: 'devil',
        describe: '击败魔鬼',
        level: levels.level2
    },
    {
        name: '灵魂得救',
        url: 'devil',
        describe: '普通难度通关',
        level: levels.level1
    },
    {
        name: '完胜魔鬼',
        url: '/game/cuphead/awards/others#pro',
        describe: '专家难度通关',
        level: levels.level1
    },
    {
        name: '警长',
        url: 'plane', 
        describe: '1 岛全 A',
        level: levels.level1
    },
    {
        name: '首领',
        url: 'clown', 
        describe: '2 岛全 A',
        level: levels.level1
    },
    {
        name: '市长',
        url: 'ghost_train', 
        describe: '3 岛全 A',
        level: levels.level1
    },
    {
        name: '国王',
        url: 'devil', 
        describe: '地狱全 A',
        level: levels.level1
    },
    {
        name: '华丽演出',
        url: '/game/cuphead/awards/others#pro', 
        describe: '获得 S',
        level: levels.level2
    },
    {
        name: '魔法之王',
        url: 'tomb3',
        describe: '获得全部必杀技',
        level: levels.level2
    },
    {
        name: '一个都不能少',
        url: '/game/cuphead/awards/others#all_coin',
        describe: '买空商店',
        level: levels.level3
    },
    {
        name: '盆满钵满',
        url: 'danger_bridge',
        describe: '获得所有关卡金币',
        level: levels.level3
    },
    {
        name: '挥金如土',
        url: 'ghost_train',
        describe: '获得游戏全部金币',
        level: levels.level2
    },
    {
        name: '坚持格挡',
        url: 'tomb1',
        describe: '20 次格挡',
        level: levels.level3
    },
    {
        name: '格挡演出',
        url: 'tomb2',
        describe: '100 次格挡',
        level: levels.level3
    },
    {
        name: '和平主义者',
        url: 'danger_bridge',
        describe: '全 P 评分',
        level: levels.level2
    },
    {
        name: '完美过关',
        url: 'frog',
        describe: '不被击中完成一关',
        level: levels.level2
    },
    {
        name: '瓷器的力量',
        url: 'sally',
        describe: '使用必杀技击败 Boss',
        level: levels.level3
    },
    {
        name: '粉碎一击',
        url: 'slime',
        describe: '使用特殊攻击击败 Boss',
        level: levels.level3
    },
    {
        name: '赌运亨通',
        url: 'dialect',
        describe: '不被击中击败骰子王',
        level: levels.level2
    },
    {
        name: '干得漂亮，祖鲁P-26',
        url: 'dialect',
        describe: '用迷你飞机子弹击败 Boss',
        level: levels.level2
    },
    {
        name: '另辟蹊径',
        url: 'flower',
        describe: '找到一条捷径',
        level: levels.level3
    },
    {
        name: '反弹球',
        url: 'tomb3',
        describe: '连续 5 次格挡后落地',
        level: levels.level3
    },
    {
        name: '背叛',
        url: 'devil',
        describe: '向魔鬼屈服',
        level: levels.level3
    },
    {
        name: '荒野假日',
        url: 'huge',
        describe: '击败 4 岛全部boss',
        level: levels.level3
    },
    {
        name: '游骑兵',
        url: 'salt',
        describe: '4 岛全 A',
        level: levels.level3
    },
    {
        name: '生龙活虎',
        url: 'slime',
        describe: '用圣杯击败 1 个 Boss',
        level: levels.level3
    },
    {
        name: '十分贪吃',
        url: 'mouse',
        describe: '用圣杯击败 10 个 Boss',
        level: levels.level3
    },
    {
        name: '点石成金',
        url: 'sally',
        describe: '用圣杯必杀技击败 Boss',
        level: levels.level3
    },
    {
        name: '城中热话',
        url: 'clown',
        describe: '用 DLC 新武器击败一个 Boss',
        level: levels.level3
    },
    {
        name: '将军',
        url: 'castle',
        describe: '击败王堡全部 Boss',
        level: levels.level3
    },
    {
        name: '王的赞赏',
        url: 'castle',
        describe: '完成五指轮战',
        level: levels.level3
    },
    {
        name: '向厨师致意',
        url: 'salt',
        describe: '完成 4 岛',
        level: levels.level3
    },
    {
        name: '火候到位',
        url: '/game/cuphead/awards/others#pro',
        describe: '4 岛拿一个 S',
        level: levels.level3
    },
    {
        name: '高人一等',
        url: 'cow',
        describe: '不击杀小兵击败 1 个 Boss',
        level: levels.level3
    },
    {
        name: '心脏强大',
        url: 'dialect',
        describe: '获得 9 点血',
        level: levels.level3
    },
    {
        name: '于是，令人战栗的夜晚，开始了',
        url: '/game/cuphead/boss/angle_devil/#devil_angel',
        describe: '打败梦魇',
        level: levels.level3
    },
    {
        name: '圣骑士',
        url: '/game/cuphead/boss/angle_devil/#god',
        describe: '获得无上神力',
        level: levels.level3
    }
]