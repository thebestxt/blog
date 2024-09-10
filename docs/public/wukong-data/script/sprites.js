const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'sprites'

const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1803759.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_1.jpg", name: "幽魂" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_10.jpg", name: "波里个浪" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_13.jpg", name: "广谋" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_28.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_28.jpg", name: "狼刺客" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_11.jpg", name: "地狼" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_29.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_29.jpg", name: "鼠弩手" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_54.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/10.jpg", name: "沙二郎" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_27.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_27.jpg", name: "疾蝠" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_25.jpg", name: "鼠禁卫" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_9.jpg", name: "百目真人" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_26.jpg", name: "狸侍长" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_23.jpg", name: "骨悚然" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_22.jpg", name: "石双双" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_24.jpg", name: "鼠司空" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_12.jpg", name: "虎伥" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_8.jpg", name: "疯虎" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_16.jpg", name: "戒刀僧" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_17.jpg", name: "隼居士" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_20.jpg", name: "菇男" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_19.jpg", name: "夜叉奴" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_18.jpg", name: "鸦香客" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_7.jpg", name: "老人参精" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_2.jpg", name: "无量蝠" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_15.jpg", name: "赤发鬼" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_4.jpg", name: "不能" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_5.jpg", name: "不白" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_6.jpg", name: "不净" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_3.jpg", name: "不空" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_14.jpg", name: "泥塑金刚" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_9/1_21.jpg", name: "巡山鬼" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_37.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_8.jpg", name: "蛇捕头" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_36.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_7.jpg", name: "虫总兵" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_42.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_13.jpg", name: "蘑女" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_31.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_2.jpg", name: "幽灯鬼" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_34.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_5.jpg", name: "儡蜱士" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_41.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_12.jpg", name: "傀蛛士" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_40.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_11.jpg", name: "琴螂仙" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_32.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_3.jpg", name: "蝎驸马（蝎太子）" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_30.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_1.jpg", name: "虫校尉" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_33.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_4.jpg", name: "百足虫" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_35.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_6.jpg", name: "蜻蜓精" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_39.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_10.jpg", name: "蛇司药" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_38.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_4/1_9.jpg", name: "青冉冉" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_53.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/11.jpg", name: "牯都督" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_50.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/8.jpg", name: "兴烘掀·掀烘兴" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_45.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/3.jpg", name: "鳖宝" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_46.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/4.jpg", name: "燧统领" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_48.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/6.jpg", name: "雾里云·云里雾" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_47.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/5.jpg", name: "地罗刹" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_44.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/2.jpg", name: "黑脸鬼" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_43.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/1.jpg", name: "石父" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_49.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/7.jpg", name: "九叶灵芝精" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_51.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/9.jpg", name: "燧先锋" },
{ url: "https://www.gamersky.com/handbook/202408/1803759_52.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_5/10.jpg", name: "火灵元母" },
]

const levelMap = [
{ level: "特品", name: "幽魂" },
{ level: "特品", name: "无量蝠" },
{ level: "特品", name: "不空" },
{ level: "特品", name: "不能" },
{ level: "特品", name: "不白" },
{ level: "特品", name: "不净" },
{ level: "特品", name: "老人参精" },
{ level: "特品", name: "疯虎" },
{ level: "特品", name: "百目真人" },
{ level: "特品", name: "波里个浪" },
{ level: "特品", name: "地狼" },
{ level: "特品", name: "虎伥" },
{ level: "特品", name: "广谋" },
{ level: "上品", name: "泥塑金刚" },
{ level: "上品", name: "赤发鬼" },
{ level: "上品", name: "戒刀僧" },
{ level: "上品", name: "隼居士" },
{ level: "上品", name: "鸦香客" },
{ level: "上品", name: "夜叉奴" },
{ level: "上品", name: "菇男" },
{ level: "上品", name: "巡山鬼" },
{ level: "上品", name: "石双双" },
{ level: "上品", name: "骨悚然" },
{ level: "上品", name: "鼠司空" },
{ level: "上品", name: "鼠禁卫" },
{ level: "上品", name: "狸侍长" },
{ level: "上品", name: "疾蝠" },
{ level: "上品", name: "狼刺客" },
{ level: "上品", name: "鼠弩手" },
{ level: "上品", name: "虫校尉" },
{ level: "上品", name: "幽灯鬼" },
{ level: "上品", name: "蝎驸马（蝎太子）" },
{ level: "特品", name: "百足虫" },
{ level: "上品", name: "儡蜱士" },
{ level: "上品", name: "蜻蜓精" },
{ level: "特品", name: "虫总兵" },
{ level: "上品", name: "蛇捕头" },
{ level: "上品", name: "青冉冉" },
{ level: "上品", name: "蛇司药" },
{ level: "特品", name: "琴螂仙" },
{ level: "上品", name: "傀蛛士" },
{ level: "特品", name: "蘑女" },
{ level: "特品", name: "石父" },
{ level: "上品", name: "黑脸鬼" },
{ level: "上品", name: "鳖宝" },
{ level: "特品", name: "燧统领" },
{ level: "上品", name: "地罗刹" },
{ level: "特品", name: "雾里云·云里雾" },
{ level: "特品", name: "九叶灵芝精" },
{ level: "特品", name: "兴烘掀·掀烘兴" },
{ level: "特品", name: "燧先锋" },
{ level: "特品", name: "火灵元母" },
{ level: "上品", name: "牯都督" },
{ level: "特品", name: "沙二郎" },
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
    for (let i = 0; i < strArr.length; i++) {
        const v = strArr[i]
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        const findLevel = levelMap.find(item => item.name == v.name)
        res.push({
            content: v.content,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
            level: findLevel && findLevel.level ? findLevel.level : "",
            name: v.name
        })
    }

    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()