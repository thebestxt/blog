const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'armors'

const strArr = [
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_7.jpg", name: "行者戒箍", text: "这箍儿若戴了，不用教经，就会念经；\n这衣服若穿了，不用演礼，就会行礼。" },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_8.jpg", name: "百戏傩面", text: "闹里挣钱，静处安身。"},
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_9.jpg", name: "白脸子", text: "善化不足，恶化有余。"},
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_4.jpg", name: "藏风兽面", text: "避色如避仇，避风如避箭。"},
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_5.jpg", name: "青铜猴面", text: "待他灾"},
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_6.jpg", name: "长嘴脸", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_3.jpg", name: "鳖宝头骨", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_2.jpg", name: "昆蚑佛笠", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_10.jpg", name: "玄铁双角盔", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_10/1_1.jpg", name: "金身怒目面", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_48.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_14/1.jpg", name: "闭眼禅", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_50.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_2.jpg", name: "长须头面", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_51.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_3.jpg", name: "不净残面", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_55.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_7.jpg", name: "羽士云笠", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_62.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_4/2.jpg", name: "地灵伞盖", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_63.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_4/3.jpg", name: "大力王面", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_67.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_5.jpg", name: "厌火夜叉面", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_71.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_9.jpg", name: "凤翅紫金冠", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_75.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_13.jpg", name: "凡品凤翅紫金冠", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_79.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/2.jpg", name: "神珍行者戒箍", },
    { type: 1, url: "https://www.gamersky.com/handbook/202408/1803762_80.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/6.jpg", name: "神珍藏风兽面", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_1.jpg", name: "虎皮裙", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_2.jpg", name: "百戏衬钱衣", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_3.jpg", name: "行者直裰", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_4.jpg", name: "锦鳞战袍", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_5.jpg", name: "藏风兽吞铠", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_6.jpg", name: "乌金皂罗袍", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_7.jpg", name: "青铜锦征袍", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_8.jpg", name: "山珍蓑衣", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_9.jpg", name: "赭黄战袍", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_10.jpg", name: "龙鳞战袍", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_11.jpg", name: "玄铁征袍铠", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_11/1_12.jpg", name: "金身绣衫", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_52.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_4.jpg", name: "不净盘龙甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_56.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_8.jpg", name: "羽士戗金甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_59.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_11.jpg", name: "昆蚑毒敌甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_61.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_4/1.jpg", name: "阴阳法衣", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_64.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_9/1.jpg", name: "大力山文甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_68.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_6.jpg", name: "厌火绣衫", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_72.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_10.jpg", name: "锁子黄金甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_76.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_14.jpg", name: "凡品锁子黄金甲", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_79.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/3.jpg", name: "神珍行者直裰", },
    { type: 2, url: "https://www.gamersky.com/handbook/202408/1803762_80.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/7.jpg", name: "神珍藏风兽吞铠", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_1.jpg", name: "绵布扎腕", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_2.jpg", name: "南海念珠", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_3.jpg", name: "百戏护手", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_4.jpg", name: "行者扎腕", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_27.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_5.jpg", name: "锦鳞护臂", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_28.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_6.jpg", name: "藏风护臂", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_29.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_7.jpg", name: "乌金臂鞲", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_30.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_8.jpg", name: "青铜臂鞲", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_31.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_9.jpg", name: "赭黄臂甲", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_32.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_10.jpg", name: "龙鳞臂甲", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_33.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_11.jpg", name: "昆蚑刺手", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_34.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_12.jpg", name: "玄铁硬手", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_35.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_12/1_13.jpg", name: "金身护臂", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_49.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_1.jpg", name: "金刚护臂", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_53.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_5.jpg", name: "不净护釬", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_57.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_9.jpg", name: "羽士刺釬", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_60.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_6/1.jpg", name: "下毒手", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_65.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_4/4.jpg", name: "大力臂甲", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_69.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_7.jpg", name: "厌火魔手", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_74.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_12.jpg", name: "点翠飞龙釬", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_77.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_15.jpg", name: "凡品点翠飞龙釬", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_79.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/4.jpg", name: "神珍行者扎腕", },
    { type: 3, url: "https://www.gamersky.com/handbook/202408/1803762_80.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/8.jpg", name: "神珍藏风护臂", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_36.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_1.jpg", name: "绵布腿绷", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_37.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_2.jpg", name: "百戏吊腿", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_38.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_3.jpg", name: "行者腿绷", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_39.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_4.jpg", name: "锦鳞行缠", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_40.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_5.jpg", name: "青铜吊腿", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_41.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_6.jpg", name: "乌金行缠", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_42.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_7.jpg", name: "藏风护腿", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_43.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_8.jpg", name: "龙鳞胫甲", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_44.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_9.jpg", name: "昆蚑刺足", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_45.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_10.jpg", name: "玄铁硬足", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_46.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_11.jpg", name: "金身护腿", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_47.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_13/1_12.jpg", name: "赭黄胫甲", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_54.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_6.jpg", name: "不净泥足", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_58.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_2/1_10.jpg", name: "羽士护腿", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_66.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_4/5.jpg", name: "大力胫甲", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_70.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_8.jpg", name: "厌火魔足", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_73.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_11.jpg", name: "藕丝步云履", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_78.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_16.jpg", name: "凡品藕丝步云履", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_79.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/5.jpg", name: "神珍行者腿绷", },
    { type: 4, url: "https://www.gamersky.com/handbook/202408/1803762_80.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/9.jpg", name: "神珍藏风护腿", },
]
const typeCn = ['', '头冠', '衣甲', '臂甲', '腿甲']
async function fetchDetail(url) {
    return new Promise((resolve, reject) => {
        axios.get(url).then(res => {
            const $ = cheerio.load(res.data)
            const [level, name] = $('.GsWeTxt1').text().split('-')
            const content = $('.Mid2_L > div.Mid2L_ctt.block > div.Mid2L_con > p:nth-child(4)').text()

            resolve({ level, name, content })
        })
    })
}

// async function fetchDesc(name) {
//     const findItem = descrStrArr.find(v => v.name == name)
//     if (!findItem) return {}

//     return new Promise((resolve, reject) => {
//         axios.get(findItem.url).then(res => {
//             const $ = cheerio.load(res.data)

//             let readyDescr = false
//             let descr = ''

//             let readyEffect = false
//             let effect = []

//             let readyFrom = false
//             let from = []
//             $('body').html().split("\n").forEach(v => {
//                 if (v.indexOf('GsWeTxt1') > -1) {
//                     readyDescr = true
//                     return
//                 }
//                 if (readyDescr) {

//                     const $$ = cheerio.load(v)
//                     descr = $$.text()

//                     readyDescr = false
//                 }

//                 if (v.indexOf('class="GsWeTxt2">数据') > -1) {
//                     readyEffect = true
//                     return
//                 }
//                 if (readyEffect) {
//                     const $$ = cheerio.load(v)
//                     if ($$.text().indexOf('获取方式') == -1) {
//                         effect.push($$.text())
//                     }
//                 }

//                 if (v.indexOf('GsWeTxt2">获取方式') > -1) {
//                     readyEffect = false
//                     readyFrom = true
//                     return
//                 }

//                 if (readyFrom) {
//                     const $$ = cheerio.load(v)
//                     if ($$.text().indexOf('点击进入') == -1) {
//                         from.push($$.text())
//                     }
//                 }

//                 if (v.indexOf('详细获取方式：<a') > -1) {
//                     readyFrom = false
//                     return
//                 }
//             })


//             resolve({ descr, effect, from })
//         })
//     })
// }

function mkdir() {
    const dir = `../dist/${fileName}`
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir)
    }
}
async function main() {
    mkdir()

    let res = []
    for (let i = 0; i < strArr.length; i++) {
        const v = strArr[i]
        const detail = await fetchDetail(v.url)
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        // const desc = await fetchDesc(detail.name)
        res.push({
            ...detail,
            // ...desc,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
            type: typeCn[v.type]
        })
    }

    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()