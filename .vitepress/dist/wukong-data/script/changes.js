const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'changes'
const bwikiPrefix = 'https://wiki.biligame.com'
const data = [
    {
        url: "/wukong/%E8%B5%A4%E6%BD%AE",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/7/76/cysy1clmc6io6g4wd1no4kdk3ivlcbx.png/180px-%E5%8F%98%E5%8C%96-%E8%B5%A4%E6%BD%AE-%E5%9B%BE%E6%A0%87.png",
        name: "赤潮",
        describe: "赤浪三分，灼灼逼人\n\n使出后，变身化作狼妖，攻击赋予火焚灾劫",
        from: "黑风山关卡中击败头目广智获得。",
        skills: [
            { name: "轻击 “偃月”", desc: "将火枪舞得如满月一般，持续劈砍对手，积攒气势" },

            { name: "重击 “赶月”", desc: "蓄势后一瞬杀出，可连续释放 \n\n 攒满气势后，不同方向闪避再接续重击，能演化出新的强大变招" },
        ],
        eggs: [
            "在面对广谋时使用此变身，其会触发语音——“师兄被你弄死了？好，真好啊”或“用师兄的刀度我，也算死得其所”",
            "在面对金池长老时使用此变身，其会触发语音——“好徒儿，那唐僧师徒烧死没有？袈裟呢？”或“广智？我儿，你也回来了？”",
            "在面对黑风大王时使用此变身，其会触发语音——“学人玩火，难不成你想再烧一回禅院！”或“广智！命你为师父守钟，你怎败了！”",
            "在面对二郎显圣真君时使用此变身，其会触发语音——“熊罴许的长生，看来是假的”或“弄刀玩火的小妖，不配在我眼前跳”",
        ]
    },
    {
        url: "/wukong/%E7%A2%A7%E5%B0%98",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/7/7c/lvk6gw2bf8ck5s08c9nbkmbsgwxa02y.png/180px-%E5%8F%98%E5%8C%96-%E7%A2%A7%E5%B0%98-%E5%9B%BE%E6%A0%87.png",
        name: "碧尘",
        describe: "碧石化形，磊磊坚硬\n\n使出后，变身化作石精，四灾不惧。如遭击打，可积累气势",
        from: "在挟魂崖，击败石中人获得。这需要石之精魄（击败石母获得）。",
        skills: [
            { name: "轻击 “裂地”", desc: "用沉重的头颅砸向对手，连续三次，愈砸愈痛" },
            { name: "重击 “冲山”", desc: "使出全力，撞向前方\n蓄力充分，将冲出更长距离，撞击路上的所有对手" },
            { name: "法术 “压顶”", desc: "攒满气势后，即可释放此术\n高高跃起，砸向地面，土石震荡，造成较大范围伤害" },
            { name: "还原", desc: "还原真身，并倒地震伤附近的对手。" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会随机触发以下语音——",
            "“他是石头里蹦出来的，你也蹦个试试？”",
            "“这下打回原形了？”",
            "“既寻到此地，让我见见，你的真本事。”",
            "“这般身慢，那天命，也该休了。”",
            "“神通不够，再不上前，如何超过他！”",
            "“你也想做英雄？能脱身牢笼，便是大英雄……”",
            "“你想接他衣钵？这条路，太苦了……”",
            "“龙游浅水，虎落平阳。今生，你可要慎重。”",
            "使用碧尘变身后，二郎神基本不会主动攻击和识破变身（极个别情况除外），玩家可以使用此变身消耗二郎神的护盾值。",
        ]
    },
    {
        url: "/wukong/%E4%B9%8C%E5%B7%9D",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/9/93/0icc5aizg5ba0cjx84s0i5t2uh46zzu.png/180px-%E5%8F%98%E5%8C%96-%E4%B9%8C%E5%B7%9D-%E5%9B%BE%E6%A0%87.png",
        name: "乌川",
        describe: "乌风既起，退存进取\n\n使出后，变身化作寅虎，可横刀格挡，亦可化风突进\n\n变身前已攒得的棍势，也会转化成寅虎的初始气势",
        from: "六六村中挑战并击败人物寅虎后获得",
        skills: [
            { name: "轻击 “惊尘”", desc: "提黑铁大刀，斩击对手，积攒气势\n气势段数高时，更容易打退对手" },
            { name: "重击 “破土”", desc: "尽施臂力，劈下巨刃，造成大量伤害，可蓄力释放\n根据气势段数劈出的重击，可造成更多伤害" },
            { name: "格挡 “挽澜”", desc: "架起大刀，抵敌攻击\n抵挡成功可免除伤害，增加气势，亦可随时闪避，切换其他招数" },
            { name: "法术 “飒沓”", desc: "在变身期间攒满气势，方可释放此术，化全部气势为锋芒之力\n锋芒之力会缓缓消耗，在此期间，翻滚将化为风影，肆意翻腾\n锋芒之力归零后，状态自行消散" },
            { name: "轻击 “飙风”", desc: "进入飒沓状态后，将化作风影从远处瞬间欺身对手，随心劈砍，举重若轻" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“六丁六甲，见了真君，还不退下？”或“我那三尖两刃枪有些钝了，正好帮我磨琢一番”"
        ]
    },
    {
        url: "/wukong/%E7%81%B0%E8%9B%B0",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/3/3c/4zvql698eve9iceveuo8ux47bllg9jd.png/180px-%E5%8F%98%E5%8C%96-%E7%81%B0%E8%9B%B0-%E5%9B%BE%E6%A0%87.png",
        name: "灰蛰",
        describe: "见灰吹火，盛日无多\n\n使出后，变身化作鼠妖，火焚不侵，劈砍之外更能吹起火焰，赋予火焚灾劫\n\n变身前已攒得的棍势，也会转化成鼠妖的初始气势",
        from: "小西天关卡中，在地图浮屠界完成位于浮屠界下层小张太子的支线任务后，在其监牢内双头鼠尸体上获得。",
        skills: [
            { name: "轻击 “劈风”", desc: "挥舞铁刀，连斩三下，积攒气势" },
            { name: "重击 “吹火”", desc: "攒足气势后，蓄力即可施放此技，持续焚伤迎面而来的对手\n气势越足，吹得越久，火焰越猛，亦可随时闪避，不会消耗剩余气势" },
            { name: "法术 “爆躯”", desc: "释放此技，舍身燃爆，造成范围伤害还原真身" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“与妖结党，必失人心”或“偷油老鼠，丢人现眼”"
        ]
    },
    {
        url: "/wukong/%E7%9A%93%E9%9C%9C",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/d/d1/lf924eod18vctjh7i8iw2dv5zx0i5ad.png/180px-%E5%8F%98%E5%8C%96-%E7%9A%93%E9%9C%9C-%E5%9B%BE%E6%A0%87.png",
        name: "皓霜",
        describe: "皓日不追，冥夜有悔\n\n使出后，变身化作妖僧，寒冻不侵，舞风弄雪，攻击赋予寒冻灾劫\n\n变身前已攒得的棍势，也会转化成变身的初始气势",
        from: "小西天关卡中，在小雷音寺地图中击败头目海上僧后获得。",
        skills: [
            { name: "轻击 “甩袖”", desc: "用两只妖肢轮番抽击对手，积攒气势" },
            { name: "重击 “拂袖”", desc: "妖肢反向轮开，形成大范围攻击，更快积攒气势" },
            { name: "法术 “白练舞”", desc: "在变身期间攒满至少一段气势，即可施放此术\n妖肢撑地，举身施法，造出一片冻土\n阵势内的对手持续积累寒冻异常\n气势可最多积攒三段，气势越高，放出的冻土范围越大，持续时间越长" },
            { name: "轻击 “掷袖”", desc: "冻土上使用轻击，妖肢轮番向对手抛出雪球，造成寒冻伤害" },
            { name: "重击 “抛袖”", desc: "冻土上使用重击，双手团出大雪球抛向对手，将寒冻状态破坏" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“什么邪魔外道，敢在东土放肆”或“黄眉可真是……什么都收得下”"
        ]
    },
    {
        url: "/wukong/%E7%8E%84%E6%B8%8A",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/d/d8/fk5jdacri2zptjzmdrqa75dkfixkpao.png/180px-%E5%8F%98%E5%8C%96-%E7%8E%84%E6%B8%8A-%E5%9B%BE%E6%A0%87.png",
        name: "玄渊",
        describe: "玄中浸血，长命衰绝\n\n使出后，变身化作马猴，寒冻不侵，刀气赋予寒冻灾劫\n\n变身前已攒得的棍势，也会转化成变身的初始气势",
        from: "小西天关卡中击败妖王黄眉后获得。",
        skills: [
            { name: "轻击 “春荣”", desc: "长刀旋舞，连连斩下，积攒气势\n最后一式能挥出刀气，造成更多伤害" },
            { name: "重击 “冬枯”", desc: "较轻击沉缓，但伤害更高，气势积攒更快\n最后一式能挥出刀气，重创对手" },
            { name: "法术 “云来”", desc: "在变身期间攒满气势，即可释放此术\n举刀念咒，召唤风雪，让自身进入寒意状态\n寒意状态下，每次攻击都带有强硬刀气，同时翻滚化为云雾，进退自如" },
            { name: "法术 “雾往”", desc: "寒意状态下，可释放此术\n瞬间欺身，迎风一刀，同时消耗气势与神力，造成可观伤害" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“你得谢我，没有对花果山赶尽杀绝”或“连眷族也杀，你比那猴子还恶”"
        ]
    },
    {
        url: "/wukong/%E8%97%95%E9%9B%B9",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/c/c5/kiucs52i8lwdyo4x556frto0r2ns3dj.png/180px-%E5%8F%98%E5%8C%96-%E8%97%95%E9%9B%B9-%E5%9B%BE%E6%A0%87.png",
        name: "藕雹",
        describe: "藕丝寸断，虽胜犹残\n使出后，变身化作虫妖，毒伤不侵，攻击赋予毒伤灾劫",
        from: "",
        skills: [
            { name: "毁人（轻击）", desc: "轻击招式，挥舞手中利刃，划伤对手。" },
            { name: "虐己（重击）", desc: "重击招式，自伤身体，将体内虫卵附着在刀刃之上。蓄力后释放，最多可垒叠四层。\n此后每次轻击命中对手，都会消耗一层虫卵。虫卵附着于对手伤口，孵化为成虫蛰伏，一定时间后死亡。" },
            { name: "功成（法术）", desc: "对手已被毒虫寄生时，号令其集体爆裂。\n可令对手瞬息遭受严重创伤，同时部分虫群返回自身，治愈一定生命。" },
            { name: "身退（还原技）", desc: "自身完全爆裂，造成范围伤害。\n还原真身时，亦能顺势施展功成，引爆对手身上尚未消退的毒虫。" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“毒魔恶怪，脏了梅山的雪！”或“真本事斗不过，拿这种东西来恶心我？”"
        ]
    },
    {
        url: "/wukong/%E9%87%91%E5%B2%9A",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/0/0a/tr4ygqo93ds0n6rg5a7xe5wjr2rl6j6.png/180px-%E5%8F%98%E5%8C%96-%E9%87%91%E5%B2%9A-%E5%9B%BE%E6%A0%87.png",
        name: "金岚",
        describe: "金雷掣电，腾挪翩跹\n\n使出后，变身化作小黄龙，雷蛰不侵，攻击时能识破敌人招式，攻击赋予雷蛰灾劫",
        from: "在盘丝岭关卡中的“盘丝洞-堕龙壁”土地庙附近击败妖王小黄龙后获得，需拿到飞龙鳞片并全部击败赤髯龙、小骊龙、青背龙后才能挑战",
        skills: [
            { name: "轻击 “浮光”", desc: "挑舞刀光，贯索连斩" },
            { name: "重击 “掠影”", desc: "敛声屏气，直扑对手面门" },
            { name: "切手技 “无恙”", desc: "轻击衔接重击，可打出切手技\n若此时对手正好打来，还能识破出招，反弹攻击，并积攒一段气势" },
            { name: "重击 “三千阳春”", desc: "攒满至少一段气势后，重击“掠影”替换为新招数“三千阳春”\n黄龙跃入空中，引雷电于刀锋，从对手顶门砸下，造成大量伤害\n若落地时继续重击，还将返身再跃，总共可跳劈三次\n该招式一旦使出，气势归零" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“他们四个，终究是没能逃过天命啊”或“淮渎龙神？当年切磋，可是我手下败将！”"
        ]
    },
    {
        url: "/wukong/%E9%BB%AF%E9%9B%B7",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/d/d6/s871dozam4vov8kv688smdi15h7lwn0.png/180px-%E5%8F%98%E5%8C%96-%E9%BB%AF%E9%9B%B7-%E5%9B%BE%E6%A0%87.png",
        name: "黯雷",
        describe: "黯中孕变，耿耿向前\n使用后，变身化作马妖。雷蛰不侵，攻击赋予雷蛰灾劫\n变身前已攒得的棍势，会转化成变身的初始气势",
        from: "马天霸变身，需要完成马哥支线",
        skills: [
            { name: "", describe: "" }
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音——“你救不了他，也救不了牛魔王”或“变作这幅模样，是也想做个弼马温？”"
        ]
    },
    {
        url: "/wukong/%E9%9D%92%E7%A9%B9",
        img: "https://patchwiki.biligame.com/images/wukong/thumb/b/b5/s65grm48pt06xlrxe6glzl5mmdjfago.png/180px-%E5%8F%98%E5%8C%96-%E9%9D%92%E7%A9%B9-%E5%9B%BE%E6%A0%87.png",
        name: "青穹",
        describe: "青天为瓦，日月作窗\n\n使用后，变身化作石猿。毒伤不侵，雷蛰不侵，处于寒冻、火焚状态时，会吸收灾劫并强化自身。继承天命人法术并化为己用\n\n变身前已攒得的棍势，会转化成变身的初始气势",
        from: "进入地图隐·梅山，击败隐藏boss二郎显圣真君即可获得。",
        skills: [
            { name: "搠地（轻击）", desc: "一顿猛砸，积攒气势" },
            { name: "擎天（重击）", desc: "瞑目蹲身，将身一纵，拳头猛击对手，可蓄力后释放。 若经寒冬/火焚强化，攻击将附带更多额外效果。 蓄力后亦可使用翻滚取消，气势依然保留。" },
            { name: "万法通（法术）", desc: "积攒气势，即可释放多种法术。 法术由天命人自身法术整备情况而定，每种法术消耗的气势段落数各有不同。" },
        ],
        eggs: [
            "在面对二郎显圣真君时使用此变身，其会触发语音————“法天象地？差得远了”或“纵然化成这般模样，终归不是他”，但触发概率较低。"
        ]
    },
]

function mkdir() {
    const dir = `../dist/${fileName}`
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir)
    }
}
async function main() {
    mkdir()

    let res = []
    for (let i = 0; i < data.length; i++) {
        const v = data[i]
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        res.push({
            ...v,
            img: `${fileName}/${localImgFileName}`,
            originUrl: `${bwikiPrefix}${v.url}`,
        })
    }

    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()