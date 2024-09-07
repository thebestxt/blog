const fs = require('fs');
const namebook = {
    "small": [
        { "name": "狼斥候", "from": 1 },
        { "name": "狼剑客", "from": 1 },
        { "name": "狼校卫", "from": 1 },
        { "name": "狼力士", "from": 1 },
        { "name": "狼弓手", "from": 1 },
        { "name": "狼侍卫", "from": 1 },
        { "name": "狼刺客", "from": 1 },
        { "name": "小呱呱", "from": 1 },
        { "name": "鸦香客", "from": 1 },
        { "name": "山匪头子", "from": 1 },
        { "name": "骨嶙峋", "from": 1 },
        { "name": "蛇巡司", "from": 1 },
        { "name": "小菌君", "from": 1 },
        { "name": "小人参精", "from": 1 },
        { "name": "鼠弩手", "from": 2 },
        { "name": "鼠校卫", "from": 2 },
        { "name": "鼠司空", "from": 2 },
        { "name": "鼠都尉", "from": 2 },
        { "name": "鼠禁卫", "from": 2 },
        { "name": "石磷磷", "from": 2 },
        { "name": "石苍苍", "from": 2 },
        { "name": "石双双", "from": 2 },
        { "name": "骨灵精", "from": 2 },
        { "name": "骨悚然", "from": 2 },
        { "name": "疾蝠", "from": 2 },
        { "name": "干尸", "from": 2 },
        { "name": "鼬侍郎", "from": 2 },
        { "name": "狸侍长", "from": 2 },
        { "name": "小灵芝精", "from": 2 },
        { "name": "支应僧", "from": 3 },
        { "name": "戒刀僧", "from": 3 },
        { "name": "提炉僧", "from": 3 },
        { "name": "迎客僧", "from": 3 },
        { "name": "监院僧", "from": 3 },
        { "name": "双刀僧", "from": 3 },
        { "name": "青蝠", "from": 3 },
        { "name": "雪僵尸", "from": 3 },
        { "name": "巡山鬼", "from": 3 },
        { "name": "穿云鬼", "from": 3 },
        { "name": "冻饿鬼", "from": 3 },
        { "name": "赤发鬼", "from": 3 },
        { "name": "掌灯狱使", "from": 3 },
        { "name": "夜叉奴", "from": 3 },
        { "name": "隼居士", "from": 3 },
        { "name": "狼护法", "from": 3 },
        { "name": "鳖宝", "from": 3 },
        { "name": "雷长老", "from": 3 },
        { "name": "焦面鬼王", "from": 3 },
        { "name": "泥塑金刚", "from": 3 },
        { "name": "地莲精", "from": 3 },
        { "name": "巫山小妖", "from": 4 },
        { "name": "傀蛛士", "from": 4 },
        { "name": "儡蜱士", "from": 4 },
        { "name": "幽灯鬼", "from": 4 },
        { "name": "猛虫精", "from": 4 },
        { "name": "蜻蜓精", "from": 4 },
        { "name": "蚂蜂精", "from": 4 },
        { "name": "虫校尉", "from": 4 },
        { "name": "石蛛", "from": 4 },
        { "name": "琴螂幼虫", "from": 4 },
        { "name": "利爪茧", "from": 4 },
        { "name": "蝎太子", "from": 4 },
        { "name": "御剑道士", "from": 4 },
        { "name": "拂尘道士", "from": 4 },
        { "name": "执杖道士", "from": 4 },
        { "name": "蛇药司", "from": 4 },
        { "name": "蛇捕头", "from": 4 },
        { "name": "虫羽士", "from": 4 },
        { "name": "青冉冉", "from": 4 },
        { "name": "阴兵·力士", "from": 5 },
        { "name": "阴兵·弓手", "from": 5 },
        { "name": "阴兵·火牛", "from": 5 },
        { "name": "阴兵·焦尸", "from": 5 },
        { "name": "阴兵·黑脸鬼", "from": 5 },
        { "name": "焰蝠", "from": 5 },
        { "name": "牛侍长", "from": 5 },
        { "name": "牛校卫", "from": 5 },
        { "name": "牛力士", "from": 5 },
        { "name": "火烈烈", "from": 5 },
        { "name": "炎赫赫", "from": 5 },
        { "name": "火灵童子", "from": 5 },
        { "name": "行什", "from": 5 },
        { "name": "地罗刹", "from": 5 },
        { "name": "海罗刹", "from": 5 },
        { "name": "火长老", "from": 5 },
        { "name": "牯都督", "from": 5 },
        { "name": "鹰天兵", "from": 6 },
        { "name": "犬天兵", "from": 6 },
        { "name": "豺天兵", "from": 6 },
        { "name": "天将", "from": 6 }
    ],
    "boss": [
        { "name": "牯护院", "from": 1 },
        { "name": "广智", "from": 1 },
        { "name": "广谋", "from": 1 },
        { "name": "波里个浪", "from": 1 },
        { "name": "浪里个波", "from": 2 },
        { "name": "地狼", "from": 2 },
        { "name": "沙国王父子", "from": 2 },
        { "name": "沙大郎", "from": 2 },
        { "name": "石母", "from": 2 },
        { "name": "虎伥", "from": 2 },
        { "name": "百目真人", "from": 2 },
        { "name": "疯虎", "from": 2 },
        { "name": "\"虎先锋\"", "from": 2 },
        { "name": "魔将·莲眼", "from": 3 },
        { "name": "魔将·妄相", "from": 3 },
        { "name": "魔将·劫波", "from": 3 },
        { "name": "无量蝠", "from": 3 },
        { "name": "浪里个浪", "from": 3 },
        { "name": "老人参精", "from": 3 },
        { "name": "不白", "from": 3 },
        { "name": "不净", "from": 3 },
        { "name": "不能", "from": 3 },
        { "name": "不空", "from": 3 },
        { "name": "海上僧", "from": 3 },
        { "name": "赤尻马猴", "from": 3 },
        { "name": "六妹", "from": 4 },
        { "name": "五妹", "from": 4 },
        { "name": "四姐", "from": 4 },
        { "name": "三姐", "from": 4 },
        { "name": "二姐", "from": 4 },
        { "name": "大姐", "from": 4 },
        { "name": "琴螂仙", "from": 4 },
        { "name": "百足虫", "from": 4 },
        { "name": "右手虫", "from": 4 },
        { "name": "波里个波", "from": 4 },
        { "name": "虫总兵", "from": 4 },
        { "name": "靡道人", "from": 4 },
        { "name": "五行战车", "from": 5 },
        { "name": "石父", "from": 5 },
        { "name": "急如火，快如风", "from": 5 },
        { "name": "云里雾，雾里云", "from": 5 },
        { "name": "兴烘掀，掀烘兴", "from": 5 },
        { "name": "燧统领", "from": 5 },
        { "name": "燧先锋", "from": 5 },
        { "name": "火灵原母", "from": 5 },
        { "name": "波浪浪", "from": 5 },
        { "name": "石子", "from": 6 },
        { "name": "毒统领", "from": 6 },
        { "name": "水木兽", "from": 6 },
        { "name": "跳浪蛟", "from": 6 },
        { "name": "浪波波", "from": 6 },
        { "name": "金甲犀", "from": 6 },
        { "name": "步云鹿", "from": 6 },
        { "name": "凤翅将军", "from": 6 },
        { "name": "碧臂螂", "from": 6 }
    ],
    "king": [
        { "name": "灵虚子", "from": 1 },
        { "name": "赤髯龙", "from": 1 },
        { "name": "金池长老", "from": 1 },
        { "name": "黑风大王", "from": 1 },
        { "name": "黑熊精", "from": 1 },
        { "name": "虎先锋", "from": 2 },
        { "name": "石先锋", "from": 2 },
        { "name": "石敢当", "from": 2 },
        { "name": "小骊龙", "from": 2 },
        { "name": "蝜蝂", "from": 2 },
        { "name": "黄风大圣", "from": 2 },
        { "name": "亢金龙", "from": 3 },
        { "name": "亢金星君", "from": 3 },
        { "name": "魔将·妙音", "from": 3 },
        { "name": "青背龙", "from": 3 },
        { "name": "黄眉", "from": 3 },
        { "name": "紫珠儿", "from": 4 },
        { "name": "小黄龙", "from": 4 },
        { "name": "毒敌大王", "from": 4 },
        { "name": "晦月魔君", "from": 4 },
        { "name": "百眼魔君", "from": 4 },
        { "name": "阴阳鱼", "from": 5 },
        { "name": "璧水金睛兽", "from": 5 },
        { "name": "红孩儿", "from": 5 },
        { "name": "夜叉王", "from": 5 },
        { "name": "大石敢当", "from": 6 }
    ],
    "character": [
        { "name": "白衣秀士", "from": 1 },
        { "name": "黑风山土地", "from": 1 },
        { "name": "申猴", "from": 1 },
        { "name": "石中人", "from": 2 },
        { "name": "黄袍员外", "from": 2 },
        { "name": "无头僧", "from": 2 },
        { "name": "灵吉菩萨", "from": 2 },
        { "name": "戌狗", "from": 2 },
        { "name": "龟将", "from": 3 },
        { "name": "灵狐", "from": 3 },
        { "name": "翠笠武师", "from": 3 },
        { "name": "小张太子", "from": 3 },
        { "name": "小西天土地", "from": 3 },
        { "name": "寅虎", "from": 3 },
        { "name": "辰龙", "from": 3 },
        { "name": "猪八戒", "from": 4 },
        { "name": "黑手道人", "from": 4 },
        { "name": "鹤仙人", "from": 4 },
        { "name": "红依", "from": 4 },
        { "name": "火焰山土地", "from": 5 },
        { "name": "马天霸", "from": 5 },
        { "name": "皓斧为士", "from": 5 },
        { "name": "萍萍", "from": 5 },
        { "name": "铁扇公主", "from": 5 },
        { "name": "牛魔王", "from": 5 },
        { "name": "王灵官", "from": 6 },
        { "name": "通臂猿猴", "from": 6 },
        { "name": "老猴子", "from": 6 },
        { "name": "弥勒", "from": 6 },
        { "name": "二郎显圣真君", "from": 6 },
        { "name": "大圣残骸", "from": 6 },
        { "name": "袁守城", "from": 6 }
    ],
    "seats": [
        { "name": "苍狼林山亭内", "from": 1 },
        { "name": "翠竹林岩洞内", "from": 1 },
        { "name": "黑风洞崖岸前", "from": 1 },
        { "name": "沙门村佛亭前", "from": 2 },
        { "name": "碎石台谷壑前", "from": 2 },
        { "name": "卧虎寺塑像底", "from": 2 },
        { "name": "枕石坪枯松下", "from": 2 },
        { "name": "黄风镇佛窟前", "from": 2 },
        { "name": "沙门界石岩上", "from": 2 },
        { "name": "照鉴湖雪树下", "from": 3 },
        { "name": "浮屠界冰崖底", "from": 3 },
        { "name": "戒语廊佛像前", "from": 3 },
        { "name": "一念壁石道旁", "from": 3 },
        { "name": "雷音寺佛殿内", "from": 3 },
        { "name": "碎玉池摩崖前", "from": 4 },
        { "name": "中层幽阴树下", "from": 4 },
        { "name": "底层洞天深处", "from": 4 },
        { "name": "虎蛇虫林崖头", "from": 4 },
        { "name": "黄花观松柟间", "from": 4 },
        { "name": "紫云山巉岩上", "from": 4 },
        { "name": "春秋寨崖像前", "from": 5 },
        { "name": "翠云殿坐佛前", "from": 5 },
        { "name": "火燎三关崖前", "from": 5 },
        { "name": "炼魔坑石屏前", "from": 5 }
    ]
}

const rubys = [
    {
      name: "仙胞石片",
      from: "第一回【黑风山-苍狼林】击败【泥塑金刚】获得"
    },
    {
      name: "虎筋绦子",
      from: "第一回【黑风山-苍狼林】击败【赤发鬼】获得"
    },
    {
      name: "金华玉萼",
      from: "第一回【黑风山-苍狼林】击败【戒刀僧】获得"
    },
    {
      name: "仙箓",
      from: "第一回【黑风山-翠竹林】击败【隼居士】获得"
    },
    {
      name: "金色鲤",
      from: "第一回【黑风山-翠竹林】击败【鸦香客】获得"
    },
    {
      name: "未来珠",
      from: "第一回【黑风山-翠竹林】击败【夜叉奴】获得"
    },
    {
      name: "日金乌",
      from: "第一回【黑风山-黑风洞】击败【菇男】获得"
    },
    {
      name: "月玉兔",
      from: "第一回【黑风山-黑风洞】击败【巡山鬼】获得"
    },
    {
      name: "定颜珠",
      from: "第一回【黑风山-黑风洞】击败【地狼】获得"
    },
    {
      name: "水火篮",
      from: "第一回【黑风山-黑风洞】击败【虎伥】获得"
    },
    {
      name: "辟水珠",
      from: "第一回【黑风山-黑风洞】击败【广谋】获得"
    },
    {
      name: "琥珀念珠",
      from: "第二回【黄风岭-沙门村】击败【石双双】获得"
    },
    {
      name: "金棕衣",
      from: "第二回【黄风岭-沙门村】击败【骨悚然】获得"
    },
    {
      name: "博山炉",
      from: "第二回【黄风岭-沙门村】击败【鼠司空】获得"
    },
    {
      name: "不求人",
      from: "第二回【黄风岭-沙门村】击败【鼠禁卫】获得"
    },
    {
      name: "吉祥灯",
      from: "第二回【黄风岭-卧虎寺】击败【狸侍长】获得"
    },
    {
      name: "兽与佛",
      from: "第二回【黄风岭-卧虎寺】击败【疾蝠】获得"
    },
    {
      name: "铜佛坠",
      from: "第二回【黄风岭-卧虎寺】击败【狼刺客】获得"
    },
    {
      name: "雷火印",
      from: "第二回【黄风岭-黄风洞】击败【鼠弩手】获得"
    },
    {
      name: "君子牌",
      from: "第二回【黄风岭-黄风洞】击败【虫校尉】获得"
    },
    {
      name: "卵中骨",
      from: "第二回【黄风岭-黄风洞】击败【幽灯鬼】获得"
    },
    {
      name: "白贝腰链",
      from: "第三回【小西天-照鉴湖】击败【蝎驸马】获得"
    },
    {
      name: "细磁茶盂",
      from: "第三回【小西天-照鉴湖】击败【儡蜱士】获得"
    },
    {
      name: "猫睛宝串",
      from: "第三回【小西天-照鉴湖】击败【蜻蜓精】获得"
    },
    {
      name: "玛瑙罐",
      from: "第三回【小西天-浮屠界】击败【蛇捕头】获得"
    },
    {
      name: "虎头牌",
      from: "第三回【小西天-浮屠界】击败【青冉冉】获得"
    },
    {
      name: "砗磲配",
      from: "第三回【小西天-浮屠界】击败【蛇司药】获得"
    },
    {
      name: "琉璃舍利瓶",
      from: "第三回【小西天-雷音寺】击败【傀蛛士】获得"
    },
    {
      name: "风铎",
      from: "第四回【盘丝岭-盘丝洞】击败【黑脸鬼】获得"
    },
    {
      name: "白狐毫",
      from: "第四回【盘丝岭-盘丝洞】击败【鳖宝】获得"
    },
    {
      name: "三清令",
      from: "第五回【火焰山-翠云山】击败【地罗刹】获得"
    },
    {
      name: "金钮",
      from: "第五回【火焰山-火云洞】击败【牯都督】获得"
    },
    {
      name: "耐雪枝",
      from: "第三回【小西天-浮屠界】击败【不空】获得"
    },
    {
      name: "阳燧珠",
      from: "第五回【火焰山-火焰山】击败【兴烘掀·掀烘兴】获得"
    },
    {
      name: "错金银带钩",
      from: "第三回【小西天-浮屠界】击败【不能】获得"
    },
    {
      name: "雷榍",
      from: "第三回【小西天-浮屠界】击败【不白】获得"
    },
    {
      name: "摩尼珠",
      from: "第三回【小西天-浮屠界】击败【不净】获得"
    }
  ];
let res = []
// Object.keys(namebook).forEach(k => {
//     if (k == 'seats') {
//         return
//     }
//     const v = namebook[k]
//     v.forEach(vv => {
//         res.push({
//             type: k,
//             from: vv.from,
//             name: vv.name
//         })
//     })
// })

// const typeMap = {
//     small: '小妖',
//     boss: '头目',
//     king: '妖王',
//     character: '人物'
// }
// fs.writeFileSync('1.log', res.map(v => `${typeMap[v.type]} - ${v.name} - 第${v.from}章`).join("\n"))

// res = rubys.map(v => `${v.name} - ${v.from}`).join("\n")
// fs.writeFileSync('1.log', res)

// const weapons = [
//     {
//         level: "凡品",
//         name: "柳木棍",
//         from: "初始解锁",
//         link: "https://www.gamersky.com/handbook/202408/1803625.shtml"
//     },
//     {
//         level: "良品",
//         name: "铜云棒",
//         from: "第一回-黑风山,击败黑风大王后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_2.shtml"
//     },
//     {
//         level: "良品",
//         name: "鳞棍·双蛇",
//         from: "第一回-黑风山,击败黑熊精后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_3.shtml"
//     },
//     {
//         level: "上品",
//         name: "兽棍·熊罴",
//         from: "第二回-黄风岭,击败虎先锋后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_4.shtml"
//     },
//     {
//         level: "上品",
//         name: "出云棍",
//         from: "第二回-黄风岭,击败黄风大圣后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_5.shtml"
//     },
//     {
//         level: "特品",
//         name: "鳞棍·蟠龙",
//         from: "第三回-小西天,击败亢金龙后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_6.shtml"
//     },
//     {
//         level: "特品",
//         name: "兽棍·貂鼠",
//         from: "第三回-小西天,击败黄眉后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_7.shtml"
//     },
//     {
//         level: "特品",
//         name: "鳞棍·亢金",
//         from: "第三回-小西天,击败亢金星君后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_8.shtml"
//     },
//     {
//         level: "特品",
//         name: "楮白枪",
//         from: "第四回-盘丝岭,击败紫珠儿后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_9.shtml"
//     },
//     {
//         level: "神珍",
//         name: "飞龙宝杖",
//         from: "第四回-盘丝岭,击败小黄龙后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_10.shtml"
//     },
//     {
//         level: "仙品",
//         name: "狼牙棒",
//         from: "第四回-盘丝岭,击败毒敌大王后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_11.shtml"
//     },
//     {
//         level: "特品",
//         name: "几丁棍",
//         from: "第四回-盘丝岭,击败百眼魔君后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_12.shtml"
//     },
//     {
//         level: "仙品",
//         name: "昆棍·蛛仙",
//         from: "第四回-盘丝岭,击败晦月魔君后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_13.shtml"
//     },
//     {
//         level: "仙品",
//         name: "昆棍·百眼",
//         from: "第五回-火焰山,击败阴阳鱼后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_14.shtml"
//     },
//     {
//         level: "仙品",
//         name: "业火杖",
//         from: "第五回-火焰山,击败璧水金睛兽后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_15.shtml"
//     },
//     {
//         level: "仙品",
//         name: "兽棍·金睛",
//         from: "第五回-火焰山,击败红孩儿后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_16.shtml"
//     },
//     {
//         level: "神珍",
//         name: "如意金箍棒",
//         from: "跟随剧情在第六回花果山集齐神珍大圣套装后,触发剧情,跟随猪八戒进入水帘洞即可自动获得。",
//         link: "https://www.gamersky.com/handbook/202408/1803625_17.shtml"
//     },
//     {
//         level: "神珍",
//         name: "三尖两刃枪",
//         from: "第六回-花果山,击败夜叉王后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_18.shtml"
//     },
//     {
//         level: "神珍",
//         name: "天龙棍",
//         from: "第六回-花果山,击败大石敢当后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_19.shtml"
//     },
//     {
//         level: "神珍",
//         name: "昆棍·通天",
//         from: "第六回-花果山,击败通臂猿猴后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_20.shtml"
//     },
//     {
//         level: "神珍",
//         name: "混铁棍",
//         from: "第六回-花果山,击败王灵官后获得",
//         link: "https://www.gamersky.com/handbook/202408/1803625_21.shtml"
//     }
// ];

// const armors = [
//     {
//         name: "行者戒箍",
//         level: "",
//         part: "头冠",
//         from: "初始获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762.shtml"
//     },
//     {
//         name: "百戏傩面",
//         level: "",
//         part: "头冠",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_2.shtml"
//     },
//     {
//         name: "白脸子",
//         level: "",
//         part: "头冠",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_3.shtml"
//     },
//     {
//         name: "藏风兽面",
//         level: "",
//         part: "头冠",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_4.shtml"
//     },
//     {
//         name: "青铜猴面",
//         level: "",
//         part: "头冠",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_5.shtml"
//     },
//     {
//         name: "长嘴脸",
//         level: "",
//         part: "头冠",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_6.shtml"
//     },
//     {
//         name: "鳖宝头骨",
//         level: "",
//         part: "头冠",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_7.shtml"
//     },
//     {
//         name: "昆蚑佛笠",
//         level: "",
//         part: "头冠",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_8.shtml"
//     },
//     {
//         name: "玄铁双角盔",
//         level: "",
//         part: "头冠",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_9.shtml"
//     },
//     {
//         name: "金身怒目面",
//         level: "",
//         part: "头冠",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_10.shtml"
//     },
//     {
//         name: "虎皮裙",
//         level: "",
//         part: "衣甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_11.shtml"
//     },
//     {
//         name: "百戏衬钱衣",
//         level: "",
//         part: "衣甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_12.shtml"
//     },
//     {
//         name: "行者直裰",
//         level: "",
//         part: "衣甲",
//         from: "初始获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_13.shtml"
//     },
//     {
//         name: "锦鳞战袍",
//         level: "",
//         part: "衣甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_14.shtml"
//     },
//     {
//         name: "藏风兽吞铠",
//         level: "",
//         part: "衣甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_15.shtml"
//     },
//     {
//         name: "乌金皂罗袍",
//         level: "",
//         part: "衣甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_16.shtml"
//     },
//     {
//         name: "青铜锦征袍",
//         level: "",
//         part: "衣甲",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_17.shtml"
//     },
//     {
//         name: "山珍蓑衣",
//         level: "",
//         part: "衣甲",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_18.shtml"
//     },
//     {
//         name: "赭黄战袍",
//         level: "",
//         part: "衣甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_19.shtml"
//     },
//     {
//         name: "龙鳞战袍",
//         level: "",
//         part: "衣甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_20.shtml"
//     },
//     {
//         name: "玄铁征袍铠",
//         level: "",
//         part: "衣甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_21.shtml"
//     },
//     {
//         name: "金身绣衫",
//         level: "",
//         part: "衣甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_22.shtml"
//     },
//     {
//         name: "绵布扎腕",
//         level: "",
//         part: "臂甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_23.shtml"
//     },
//     {
//         name: "南海念珠",
//         level: "",
//         part: "臂甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_24.shtml"
//     },
//     {
//         name: "百戏护手",
//         level: "",
//         part: "臂甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_25.shtml"
//     },
//     {
//         name: "行者扎腕",
//         level: "",
//         part: "臂甲",
//         from: "初始获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_26.shtml"
//     },
//     {
//         name: "锦鳞护臂",
//         level: "",
//         part: "臂甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_27.shtml"
//     },
//     {
//         name: "藏风护臂",
//         level: "",
//         part: "臂甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_28.shtml"
//     },
//     {
//         name: "乌金臂鞲",
//         level: "",
//         part: "臂甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_29.shtml"
//     },
//     {
//         name: "青铜臂鞲",
//         level: "",
//         part: "臂甲",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_30.shtml"
//     },
//     {
//         name: "赭黄臂甲",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_31.shtml"
//     },
//     {
//         name: "龙鳞臂甲",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_32.shtml"
//     },
//     {
//         name: "昆蚑刺手",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_33.shtml"
//     },
//     {
//         name: "玄铁硬手",
//         level: "",
//         part: "臂甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_34.shtml"
//     },
//     {
//         name: "金身护臂",
//         level: "",
//         part: "臂甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_35.shtml"
//     },
//     {
//         name: "绵布腿绷",
//         level: "",
//         part: "腿甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_36.shtml"
//     },
//     {
//         name: "百戏吊腿",
//         level: "",
//         part: "腿甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_37.shtml"
//     },
//     {
//         name: "行者腿绷",
//         level: "",
//         part: "腿甲",
//         from: "初始获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_38.shtml"
//     },
//     {
//         name: "锦鳞行缠",
//         level: "",
//         part: "腿甲",
//         from: "第一回-黑风山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_39.shtml"
//     },
//     {
//         name: "青铜吊腿",
//         level: "",
//         part: "腿甲",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_40.shtml"
//     },
//     {
//         name: "乌金行缠",
//         level: "",
//         part: "腿甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_41.shtml"
//     },
//     {
//         name: "藏风护腿",
//         level: "",
//         part: "腿甲",
//         from: "第二回-黄风岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_42.shtml"
//     },
//     {
//         name: "龙鳞胫甲",
//         level: "",
//         part: "腿甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_43.shtml"
//     },
//     {
//         name: "昆蚑刺足",
//         level: "",
//         part: "腿甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_44.shtml"
//     },
//     {
//         name: "玄铁硬足",
//         level: "",
//         part: "腿甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_45.shtml"
//     },
//     {
//         name: "金身护腿",
//         level: "",
//         part: "腿甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_46.shtml"
//     },
//     {
//         name: "赭黄胫甲",
//         level: "",
//         part: "腿甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_47.shtml"
//     },
//     {
//         name: "闭眼禅",
//         level: "",
//         part: "头冠",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_48.shtml"
//     },
//     {
//         name: "金刚护臂",
//         level: "",
//         part: "臂甲",
//         from: "第三回-小西天获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_49.shtml"
//     },
//     {
//         name: "长须头面",
//         level: "",
//         part: "头冠",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_50.shtml"
//     },
//     {
//         name: "不净残面",
//         level: "",
//         part: "头冠",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_51.shtml"
//     },
//     {
//         name: "不净盘龙甲",
//         level: "",
//         part: "衣甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_52.shtml"
//     },
//     {
//         name: "不净护釬",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_53.shtml"
//     },
//     {
//         name: "不净泥足",
//         level: "",
//         part: "腿甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_54.shtml"
//     },
//     {
//         name: "羽士云笠",
//         level: "",
//         part: "头冠",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_55.shtml"
//     },
//     {
//         name: "羽士戗金甲",
//         level: "",
//         part: "衣甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_56.shtml"
//     },
//     {
//         name: "羽士刺釬",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_57.shtml"
//     },
//     {
//         name: "羽士护腿",
//         level: "",
//         part: "腿甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_58.shtml"
//     },
//     {
//         name: "昆蚑毒敌甲",
//         level: "",
//         part: "衣甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_59.shtml"
//     },
//     {
//         name: "下毒手",
//         level: "",
//         part: "臂甲",
//         from: "第四回-盘丝岭获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_60.shtml"
//     },
//     {
//         name: "阴阳法衣",
//         level: "",
//         part: "衣甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_61.shtml"
//     },
//     {
//         name: "地灵伞盖",
//         level: "",
//         part: "头冠",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_62.shtml"
//     },
//     {
//         name: "大力王面",
//         level: "",
//         part: "头冠",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_63.shtml"
//     },
//     {
//         name: "大力山文甲",
//         level: "",
//         part: "衣甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_64.shtml"
//     },
//     {
//         name: "大力臂甲",
//         level: "",
//         part: "臂甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_65.shtml"
//     },
//     {
//         name: "大力胫甲",
//         level: "",
//         part: "腿甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_66.shtml"
//     },
//     {
//         name: "厌火夜叉面",
//         level: "",
//         part: "头冠",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_67.shtml"
//     },
//     {
//         name: "厌火绣衫",
//         level: "",
//         part: "衣甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_68.shtml"
//     },
//     {
//         name: "厌火魔手",
//         level: "",
//         part: "臂甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_69.shtml"
//     },
//     {
//         name: "厌火魔足",
//         level: "",
//         part: "腿甲",
//         from: "第五回-火焰山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_70.shtml"
//     },
//     {
//         name: "凤翅紫金冠",
//         level: "",
//         part: "头冠",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_71.shtml"
//     },
//     {
//         name: "锁子黄金甲",
//         level: "",
//         part: "衣甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_72.shtml"
//     },
//     {
//         name: "藕丝步云履",
//         level: "",
//         part: "腿甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_73.shtml"
//     },
//     {
//         name: "点翠飞龙釬",
//         level: "",
//         part: "臂甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_74.shtml"
//     },
//     {
//         name: "凤翅紫金冠",
//         level: "凡品",
//         part: "头冠",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_75.shtml"
//     },
//     {
//         name: "锁子黄金甲",
//         level: "凡品",
//         part: "衣甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_76.shtml"
//     },
//     {
//         name: "点翠飞龙釬",
//         level: "凡品",
//         part: "臂甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_77.shtml"
//     },
//     {
//         name: "藕丝步云履",
//         level: "凡品",
//         part: "腿甲",
//         from: "第六回-花果山获得",
//         link: "https://www.gamersky.com/handbook/202408/1803762_78.shtml"
//     },
// ]

// const changes = [
//     {
//         name: '狼',
//         desc: '在第一回中击败BOSS广智'
//     },
//     {
//         name: '石',
//         desc: '在第二回中完成藏风山凹的石中人支线'
//     },
//     {
//         name: '虎',
//         desc: '在第三回中进入如意画轴击败寅虎'
//     },
//     {
//         name: '鼠',
//         desc: '在第二和第三回中完成沙国三王子（小张台子、鼠都尉）支线（最终需要在小西天-浮屠界-下层获得，一层初始位置隔壁牢房尸体直接拾取，或者二层尽头的牢房击杀鼠都尉）'
//     },
//     {
//         name: '蛸',
//         desc: '在第三回小雷音寺中击败BOSS海上僧'
//     },
//     {
//         name: '猴',
//         desc: '在第三回中击败三次赤尻马猴'
//     },
//     {
//         name: '龙',
//         desc: '在第四回盘丝洞堕龙壁击败BOSS小黄龙'
//     },
//     {
//         name: '虫',
//         desc: '在第四回隐·紫云山中完成靡道人支线'
//     },
//     {
//         name: '马',
//         desc: '在第五回完成马天霸支线'
//     },
//     {
//         name: '猿',
//         desc: '在第六回返回小西天浮屠塔进入【隐·梅山】击败一系列BOSS（需要击败位于第一回、第二回、第四回、第五回隐藏区域中的4个BOSS，并且完成第三回翠笠武师的支线任务获得法术禁字法。然后返回第三回【小西天-浮屠界-浮屠塔】触发剧情即可进入隐藏地图【隐·梅山】）'
//     },
// ]

// const spirits = [
//     {
//       name: "幽魂",
//       level: "特品",
//       from: "第一回【黑风山-苍狼林-林外】土地庙出发，过桥后往右转击败获得"
//     },
//     {
//       name: "无量蝠",
//       level: "特品",
//       from: "第三回【小西天-浮屠界-上层】击败获得"
//     },
//     {
//       name: "不空",
//       level: "特品",
//       from: "第三回【小西天-浮屠界-中层】击败获得"
//     },
//     {
//       name: "不能",
//       level: "特品",
//       from: "第三回【小西天-浮屠界-下层】击败获得"
//     },
//     {
//       name: "不白",
//       level: "特品",
//       from: "第三回【小西天-浮屠界-下层】击败获得"
//     },
//     {
//       name: "不净",
//       level: "特品",
//       from: "第三回【小西天-浮屠界-下层】击败获得"
//     },
//     {
//       name: "老人参精",
//       level: "特品",
//       from: "第三回【小西天-照鉴湖】击败获得"
//     },
//     {
//       name: "疯虎",
//       level: "特品",
//       from: "第二回【黄风岭-卧虎寺】击败获得"
//     },
//     {
//       name: "百目真人",
//       level: "特品",
//       from: "第二回【黄风岭-黄风洞】击败获得"
//     },
//     {
//       name: "波里个浪",
//       level: "特品",
//       from: "第二回【黄风岭-黄风洞】击败获得"
//     },
//     {
//       name: "地狼",
//       level: "特品",
//       from: "第一回【黑风山-黑风洞】击败获得"
//     },
//     {
//       name: "虎伥",
//       level: "特品",
//       from: "第一回【黑风山-黑风洞】击败获得"
//     },
//     {
//       name: "广谋",
//       level: "特品",
//       from: "第一回【黑风山-黑风洞】击败获得"
//     },
//     {
//       name: "泥塑金刚",
//       level: "上品",
//       from: "第一回【黑风山-苍狼林】击败获得"
//     },
//     {
//       name: "赤发鬼",
//       level: "上品",
//       from: "第一回【黑风山-苍狼林】击败获得"
//     },
//     {
//       name: "戒刀僧",
//       level: "上品",
//       from: "第一回【黑风山-苍狼林】击败获得"
//     },
//     {
//       name: "隼居士",
//       level: "上品",
//       from: "第一回【黑风山-翠竹林】击败获得"
//     },
//     {
//       name: "鸦香客",
//       level: "上品",
//       from: "第一回【黑风山-翠竹林】击败获得"
//     },
//     {
//       name: "夜叉奴",
//       level: "上品",
//       from: "第一回【黑风山-翠竹林】击败获得"
//     },
//     {
//       name: "菇男",
//       level: "上品",
//       from: "第一回【黑风山-黑风洞】击败获得"
//     },
//     {
//       name: "巡山鬼",
//       level: "上品",
//       from: "第一回【黑风山-黑风洞】击败获得"
//     },
//     {
//       name: "石双双",
//       level: "上品",
//       from: "第二回【黄风岭-沙门村】击败获得"
//     },
//     {
//       name: "骨悚然",
//       level: "上品",
//       from: "第二回【黄风岭-沙门村】击败获得"
//     },
//     {
//       name: "鼠司空",
//       level: "上品",
//       from: "第二回【黄风岭-沙门村】击败获得"
//     },
//     {
//       name: "鼠禁卫",
//       level: "上品",
//       from: "第二回【黄风岭-沙门村】击败获得"
//     },
//     {
//       name: "狸侍长",
//       level: "上品",
//       from: "第二回【黄风岭-卧虎寺】击败获得"
//     },
//     {
//       name: "疾蝠",
//       level: "上品",
//       from: "第二回【黄风岭-卧虎寺】击败获得"
//     },
//     {
//       name: "狼刺客",
//       level: "上品",
//       from: "第二回【黄风岭-卧虎寺】击败获得"
//     },
//     {
//       name: "鼠弩手",
//       level: "上品",
//       from: "第二回【黄风岭-黄风洞】击败获得"
//     },
//     {
//       name: "虫校尉",
//       level: "上品",
//       from: "第二回【黄风岭-黄风洞】击败获得"
//     },
//     {
//       name: "幽灯鬼",
//       level: "上品",
//       from: "第二回【黄风岭-黄风洞】击败获得"
//     },
//     {
//       name: "蝎驸马（蝎太子）",
//       level: "上品",
//       from: "第三回【小西天-照鉴湖】击败获得"
//     },
//     {
//       name: "百足虫",
//       level: "特品",
//       from: "第三回【小西天-照鉴湖】击败获得"
//     },
//     {
//       name: "儡蜱士",
//       level: "上品",
//       from: "第三回【小西天-照鉴湖】击败获得"
//     },
//     {
//       name: "蜻蜓精",
//       level: "上品",
//       from: "第三回【小西天-照鉴湖】击败获得"
//     },
//     {
//       name: "虫总兵",
//       level: "特品",
//       from: "第三回【小西天-浮屠界】击败获得"
//     },
//     {
//       name: "蛇捕头",
//       level: "上品",
//       from: "第三回【小西天-浮屠界】击败获得"
//     },
//     {
//       name: "青冉冉",
//       level: "上品",
//       from: "第三回【小西天-浮屠界】击败获得"
//     },
//     {
//       name: "蛇司药",
//       level: "上品",
//       from: "第三回【小西天-浮屠界】击败获得"
//     },
//     {
//       name: "琴螂仙",
//       level: "特品",
//       from: "第三回【小西天-雷音寺】击败获得"
//     },
//     {
//       name: "傀蛛士",
//       level: "上品",
//       from: "第三回【小西天-雷音寺】击败获得"
//     },
//     {
//       name: "蘑女",
//       level: "特品",
//       from: "第四回【盘丝岭-盘丝洞】击败获得"
//     },
//     {
//       name: "石父",
//       level: "特品",
//       from: "第四回【盘丝岭-盘丝洞】击败获得"
//     },
//     {
//       name: "黑脸鬼",
//       level: "上品",
//       from: "第四回【盘丝岭-盘丝洞】击败获得"
//     },
//     {
//       name: "鳖宝",
//       level: "上品",
//       from: "第四回【盘丝岭-盘丝洞】击败获得"
//     },
//     {
//       name: "燧统领",
//       level: "特品",
//       from: "第五回【火焰山-翠云山】击败获得"
//     },
//     {
//       name: "地罗刹",
//       level: "上品",
//       from: "第五回【火焰山-翠云山】击败获得"
//     },
//     {
//       name: "雾里云·云里雾",
//       level: "特品",
//       from: "第五回【火焰山-火焰山】击败获得"
//     },
//     {
//       name: "九叶灵芝精",
//       level: "特品",
//       from: "第五回【火焰山-火焰山】击败获得"
//     },
//     {
//       name: "兴烘掀·掀烘兴",
//       level: "特品",
//       from: "第五回【火焰山-火焰山】击败获得"
//     },
//     {
//       name: "燧先锋",
//       level: "特品",
//       from: "第五回【火焰山-火云洞】击败获得"
//     },
//     {
//       name: "火灵元母",
//       level: "特品",
//       from: "第五回【火焰山-火云洞】击败获得"
//     },
//     {
//       name: "牯都督",
//       level: "上品",
//       from: "第五回【火焰山-火云洞】击败获得"
//     },
//     {
//       name: "沙二郎",
//       level: "特品",
//       from: "第五回【火焰山-火云洞】击败获得"
//     }
//   ];

//   const gourds = [
//     {
//       name: "燃葫芦",
//       level: "特品",
//       effect: "恢复生命值并提高攻击力",
//       from: "第三回【小西天-极乐谷-一念壁】,从土地庙出发,面对篝火往右侧山崖下方看,可以看到山崖之间横着一条石柱,从山崖边跳到石柱所在的那层,往石柱旁边转视角可以看到一个山洞,进入山洞。沿着唯一的路一直往前走,先从室内到达下雪的室外,再从室外进入室内时,可以看到佛像旁边有一个棺材,打开棺材即可获得。"
//     },
//     {
//       name: "宝莲玉葫芦",
//       level: "特品",
//       effect: "恢复生命值并提高防御力",
//       from: "第三回【小西天-照鉴湖】,从土地庙出发,沿着湖边一直往前走,走到尽头后往左转,可以看到一个山洞,进入山洞。沿着唯一的路一直往前走,可以看到一个冰冻的瀑布,跳到瀑布上方的平台,可以看到一个宝箱,打开宝箱即可获得。"
//     },
//     {
//       name: "争先红葫芦",
//       level: "上品",
//       effect: "恢复生命值并提高移动速度",
//       from: "第三回【小西天-雷音寺】,从土地庙出发,进入雷音寺后往右走,可以看到一个佛像,佛像后面有一个暗门,进入暗门。沿着唯一的路一直往前走,可以看到一个雷电球,击碎雷电球即可获得。"
//     },
//     {
//       name: "五鬼葫芦",
//       level: "上品",
//       effect: "恢复生命值并提高跳跃高度",
//       from: "第四回【盘丝岭-盘丝洞】,从土地庙出发,进入盘丝洞后往左走,可以看到一个蜘蛛网,跳到蜘蛛网上。沿着蜘蛛网一直往上爬,可以看到一个平台,平台上有一个宝箱,打开宝箱即可获得。"
//     },
//     {
//       name: "老葫芦",
//       level: "良品",
//       effect: "恢复生命值并提高生命上限",
//       from: "第五回【火焰山-翠云山】,从土地庙出发,往右走,可以看到一个山洞,进入山洞。沿着唯一的路一直往前走,可以看到一个土堆,挖开土堆即可获得。"
//     },
//     {
//       name: "妙仙葫芦",
//       level: "仙品",
//       effect: "恢复生命值并提高所有属性",
//       from: "第六回【花果山】,完成主线任务后自动获得。"
//     },
//     {
//       name: "湘妃葫芦",
//       level: "仙品",
//       effect: "恢复生命值并提高攻击速度",
//       from: "第四回【盘丝岭-盘丝洞】,完成主线任务后自动获得。"
//     },
//     {
//       name: "彩玉葫芦",
//       level: "特品",
//       effect: "恢复生命值并提高暴击率",
//       from: "第五回【火焰山-火云洞】,从土地庙出发,进入火云洞后往左走,可以看到一个岩浆池,跳过岩浆池。沿着唯一的路一直往前走,可以看到一个火焰球,击碎火焰球即可获得。"
//     },
//     {
//       name: "上清宝葫芦",
//       level: "神珍",
//       effect: "恢复生命值并提高所有属性",
//       from: "第六回【花果山】,完成所有支线任务后自动获得。"
//     },
//     {
//       name: "乾坤彩葫芦",
//       level: "神珍",
//       effect: "恢复生命值并提高所有属性",
//       from: "第六回【花果山】,击败最终BOSS后自动获得。"
//     },
//     {
//       name: "青田葫芦",
//       level: "仙品",
//       effect: "恢复生命值并提高闪避率",
//       from: "第五回【火焰山-火云洞】,完成主线任务后自动获得。"
//     }
//   ];

//   const wines = [
//     {
//       name: "椰子酒",
//       level: "良品",
//       effect: "恢复生命值",
//       from: "初始解锁"
//     },
//     {
//       name: "羔儿酿",
//       level: "上品",
//       effect: "恢复生命值并提高攻击力",
//       from: "第一回【黑风山-苍狼林】击败【泥塑金刚】获得"
//     },
//     {
//       name: "蓝桥风月",
//       level: "仙品",
//       effect: "恢复生命值并提高防御力",
//       from: "第三回【小西天-照鉴湖】击败【蝎驸马】获得"
//     },
//     {
//       name: "琼浆",
//       level: "仙品",
//       effect: "恢复生命值并提高移动速度",
//       from: "第三回【小西天-雷音寺】击败【琴螂仙】获得"
//     },
//     {
//       name: "松醪",
//       level: "特品",
//       effect: "恢复生命值并提高跳跃高度",
//       from: "第四回【盘丝岭-盘丝洞】击败【蘑女】获得"
//     },
//     {
//       name: "无忧醑",
//       level: "仙品",
//       effect: "恢复生命值并提高生命上限",
//       from: "第五回【火焰山-翠云山】击败【燧统领】获得"
//     },
//     {
//       name: "九霞清醑",
//       level: "仙品",
//       effect: "恢复生命值并提高攻击速度",
//       from: "第四回【盘丝岭-盘丝洞】击败【石父】获得"
//     },
//     {
//       name: "龙膏",
//       level: "神珍",
//       effect: "恢复生命值并提高暴击率",
//       from: "第五回【火焰山-火云洞】击败【火灵元母】获得"
//     },
//     {
//       name: "千日醉",
//       level: "神珍",
//       effect: "恢复生命值并提高所有属性",
//       from: "第六回【花果山】击败最终BOSS后自动获得"
//     },
//     {
//       name: "椰子酒（满级）",
//       level: "良品",
//       effect: "恢复生命值30%，持续恢复生命值5秒",
//       from: "椰子酒升级到满级"
//     },
//     {
//       name: "羔儿酿（满级）",
//       level: "上品",
//       effect: "恢复生命值40%，持续恢复生命值5秒，攻击力提升15%，持续30秒",
//       from: "羔儿酿升级到满级"
//     }
//   ];

//   const wineIngredients = [
//     {
//       name: "胆中珠",
//       level: "良品",
//       from: "第一回【翠竹林-白雾泽】土地庙附近，面对土地庙往左穿过大门走木制平台，靠近木制平台旁的山洞时会触发剧情，击败平台上的敌人后解救申猴，对话完毕后即可获得。"
//     },
//     {
//       name: "嫩玉藕",
//       level: "上品",
//       from: "第一回【黑风山-苍狼林】击败【泥塑金刚】获得"
//     },
//     {
//       name: "梭罗琼芽",
//       level: "上品",
//       from: "第一回【黑风山-黑风洞】击败【地狼】获得"
//     },
//     {
//       name: "铁弹",
//       level: "上品",
//       from: "第一回【黑风山-黑风洞】击败【虎伥】获得"
//     },
//     {
//       name: "铜丸",
//       level: "特品",
//       from: "第一回【黑风山-黑风洞】击败【广谋】获得"
//     },
//     {
//       name: "十二重楼胶",
//       level: "特品",
//       from: "第二回【黄风岭-沙门村】击败【疯虎】获得"
//     },
//     {
//       name: "瑶池莲子",
//       level: "上品",
//       from: "第二回【黄风岭-黄风洞】击败【百目真人】获得"
//     },
//     {
//       name: "霹雳角",
//       level: "良品",
//       from: "第二回【黄风岭-黄风洞】击败【波里个浪】获得"
//     },
//     {
//       name: "龟泪",
//       level: "特品",
//       from: "第三回【小西天-照鉴湖】击败【蝎驸马】获得"
//     },
//     {
//       name: "铁骨银参",
//       level: "上品",
//       from: "第三回【小西天-照鉴湖】击败【老人参精】获得"
//     },
//     {
//       name: "甜雪",
//       level: "良品",
//       from: "第三回【小西天-浮屠界】击败【不空】获得"
//     },
//     {
//       name: "青山骨",
//       level: "上品",
//       from: "第三回【小西天-浮屠界】击败【不能】获得"
//     },
//     {
//       name: "虎舍利",
//       level: "上品",
//       from: "第三回【小西天-浮屠界】击败【不白】获得"
//     },
//     {
//       name: "困龙须",
//       level: "特品",
//       from: "第三回【小西天-浮屠界】击败【不净】获得"
//     },
//     {
//       name: "倒马毒钩",
//       level: "上品",
//       from: "第三回【小西天-雷音寺】击败【琴螂仙】获得"
//     },
//     {
//       name: "蜂山石髓",
//       level: "上品",
//       from: "第四回【盘丝岭-盘丝洞】击败【蘑女】获得"
//     },
//     {
//       name: "血杞子",
//       level: "特品",
//       from: "第四回【盘丝岭-盘丝洞】击败【石父】获得"
//     },
//     {
//       name: "紫纹缃核",
//       level: "上品",
//       from: "第四回【盘丝岭-盘丝洞】击败【黑脸鬼】获得"
//     },
//     {
//       name: "清虚道果",
//       level: "上品",
//       from: "第四回【盘丝岭-盘丝洞】击败【鳖宝】获得"
//     },
//     {
//       name: "双冠血",
//       level: "上品",
//       from: "第五回【火焰山-翠云山】击败【燧统领】获得"
//     },
//     {
//       name: "不老藤",
//       level: "上品",
//       from: "第五回【火焰山-翠云山】击败【地罗刹】获得"
//     },
//     {
//       name: "灵台药苗",
//       level: "特品",
//       from: "第五回【火焰山-火焰山】击败【雾里云·云里雾】获得"
//     },
//     {
//       name: "瞌睡虫蜕",
//       level: "特品",
//       from: "第五回【火焰山-火焰山】击败【九叶灵芝精】获得"
//     },
//     {
//       name: "火焰丹头",
//       level: "良品",
//       from: "第五回【火焰山-火焰山】击败【兴烘掀·掀烘兴】获得"
//     },
//     {
//       name: "百花蕤",
//       level: "神珍",
//       from: "第五回【火焰山-火云洞】击败【火灵元母】获得"
//     },
//     {
//       name: "蕙性兰",
//       level: "特品",
//       from: "第五回【火焰山-火云洞】击败【牯都督】获得"
//     },
//     {
//       name: "净瓶柳叶",
//       level: "神珍",
//       from: "第五回【火焰山-火云洞】击败【沙二郎】获得"
//     }
//   ];

//   medicineDesigns = [
//     { name: '避凶药', desc: '第二回沙门村-村口，完成戌狗支线获得' },
//     { name: '坚骨药', desc: '第三回苦海-苦海北岸找到辰龙，通过辰龙支线回黄风岭-卧虎寺-地窖与戌狗对话获得' },
//     { name: '保命丹', desc: '第四回隐·紫云山落花庄右侧院子里开启宝箱获得' },
//     { name: '轻身散', desc: '第三回小雷音寺偏殿马天霸所在走廊旁边开启宝箱获得' },
//     { name: '镜中丹', desc: '第四回盘丝洞花间桥第一次揭紫符的位置附近房子里获得' },
//     { name: '聚珍伏虎丸', desc: '第三回小西天戒语廊附近宝箱获得' },
//     { name: '加味参势丸', desc: '第四回盘丝洞花间桥大喜房间内开启5个宝箱的其中一个获得' },
//     { name: '登仙散', desc: '第六回击败BOSS王灵官获得' },
//     { name: '七返火丹', desc: '第五回隐·璧水洞内开启棺材获得' },
//     { name: '延寿膏', desc: '戌狗购买' },
//     { name: '益气膏', desc: '戌狗购买' },
//     { name: '朝元膏', desc: '戌狗购买' },
//     { name: '龙光倍力丸', desc: '戌狗购买' },
//     { name: '九转还魂丹', desc: '（二周目）戌狗购买' },
// ]

// seeds = [
//     { name: '龙胆种子', from: '采集物获得' },
//     { name: '碧藕种子', from: '采集物获得' },
//     { name: '漱玉花种子', from: '采集物获得' },
//     { name: '火铃草种子', from: '采集物获得' },
//     { name: '珠树种子', from: '采集物获得' },
//     { name: '交梨种子', from: '采集物获得' },
//     { name: '甘草种子', from: '采集物获得' },
//     { name: '火枣种子', from: '采集物获得' },
//     { name: '地莲种子', from: '击杀小西天中的地莲怪随机掉落' },
//     { name: '千年人参种子', from: '击杀BOSS老人参精获得' },
//     { name: '猴头菌种子', from: '击杀BOSS蘑女获得' },
//     { name: '九叶灵芝草种子', from: '击杀BOSS九叶灵芝精获得' },
// ]

// const medicines = [
//     { name: '聚珍伏虎丸', desc: '第三回小西天戒语廊附近宝箱获得' },
//     { name: '益气膏', desc: '戌狗购买' },
//     { name: '延寿膏', desc: '戌狗购买' },
//     { name: '坚骨药', desc: '第三回苦海-苦海北岸找到辰龙，通过辰龙支线回黄风岭-卧虎寺-地窖与戌狗对话获得' },
//     { name: '避凶药', desc: '第二回沙门村-村口，完成戌狗支线获得' },
//     { name: '交梨', desc: '采集物获得' },
//     { name: '千年人参', desc: '击杀BOSS老人参精获得' },
//     { name: '猴头菌', desc: '击杀BOSS蘑女获得' },
//     { name: '九叶灵芝草', desc: '击杀BOSS九叶灵芝精获得' },
//     { name: '老山参', desc: '采集物获得' },
//     { name: '漱玉花', desc: '采集物获得' },
//     { name: '紫芝', desc: '采集物获得' },
//     { name: '火铃草', desc: '采集物获得' },
//     { name: '龙胆', desc: '采集物获得' },
//     { name: '树珍珠', desc: '采集物获得' },
//     { name: '碧藕', desc: '采集物获得' },
//     { name: '葛草', desc: '采集物获得' },
//     { name: '地涌金莲', desc: '击杀小西天中的地莲怪随机掉落' }
//   ];

//   seats = [
//     { link: 'https://www.gamersky.com/handbook/202408/1803295.shtml', title: '第一回-黑风山-苍狼林山亭内' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_2.shtml', title: '第一回-黑风山-翠竹林岩洞内' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_3.shtml', title: '第一回-黑风山-黑风洞崖岸前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_4.shtml', title: '第二回-黄风岭-沙门村佛亭前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_5.shtml', title: '第二回-黄风岭-碎石台谷壑前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_6.shtml', title: '第二回-黄风岭-卧虎寺塑像底' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_7.shtml', title: '第二回-黄风岭-枕石坪枯松下' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_8.shtml', title: '第二回-黄风岭-黄风阵佛窟前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_9.shtml', title: '第二回-黄风岭-沙门界石岩上' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_10.shtml', title: '第三回-小西天-照鉴湖雪树下' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_11.shtml', title: '第三回-小西天-浮屠界冰崖底' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_12.shtml', title: '第三回-小西天-戒语廊佛像前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_13.shtml', title: '第三回-小西天-一念壁石道旁' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_14.shtml', title: '第三回-小西天-雷音寺佛殿内' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_15.shtml', title: '第四回-盘丝岭-碎玉池摩崖前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_16.shtml', title: '第四回-盘丝岭-中层幽阴树下' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_17.shtml', title: '第四回-盘丝岭-底层洞天深处' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_18.shtml', title: '第四回-盘丝岭-虎蛇虫林崖头' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_19.shtml', title: '第四回-盘丝岭-黄花观松柟间' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_20.shtml', title: '第四回-盘丝岭-紫云山巉岩上' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_21.shtml', title: '第五回-火焰山-春秋寨崖像前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_22.shtml', title: '第五回-火焰山-翠云殿坐佛前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_23.shtml', title: '第五回-火焰山-火燎三关崖前' },
//     { link: 'https://www.gamersky.com/handbook/202408/1803295_24.shtml', title: '第五回-火焰山-炼魔坑石屏前' },
// ]
res = rubys.map(v => `${v.name} - ${v.from}`).join("\n")
fs.writeFileSync('1.log', res)
