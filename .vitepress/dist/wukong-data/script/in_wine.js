const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'in_wine'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1803193.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_1.jpg", name: "胆中珠", level: "良品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_2.jpg", name: "嫩玉藕", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_3.jpg", name: "梭罗琼芽", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_4.jpg", name: "铁弹", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_5.jpg", name: "铜丸", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_6.jpg", name: "十二重楼胶", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_7.jpg", name: "瑶池莲子", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_8.jpg", name: "霹雳角", level: "良品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_9.jpg", name: "龟泪", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_10.jpg", name: "铁骨银参", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_11.jpg", name: "甜雪", level: "良品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_12.jpg", name: "青山骨", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_13.jpg", name: "虎舍利", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_14.jpg", name: "困龙须", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_15.jpg", name: "倒马毒钩", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_16.jpg", name: "蜂山石髓", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_17.jpg", name: "血杞子", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_18.jpg", name: "紫纹缃核", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_19.jpg", name: "清虚道果", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_20.jpg", name: "双冠血", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_21.jpg", name: "不老藤", level: "上品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_22.jpg", name: "灵台药苗", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_23.jpg", name: "瞌睡虫蜕", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_24.jpg", name: "火焰丹头", level: "良品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_25.jpg", name: "百花蕤", level: "神珍", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_26.jpg", name: "蕙性兰", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803193_27.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_5/1_27.jpg", name: "净瓶柳叶", level: "神珍", desc: "" },
]

async function fetchDetail(url) {
    return new Promise((resolve, reject) => {
        axios.get(url).then(res => {
            const $ = cheerio.load(res.data)
            const name = $('.GsWeTxt1').text()
            const content = $('.Mid2L_con').text()

            resolve({name, content})
        })
    })
}

function mkdir() {
    const dir = `../dist/${fileName}`
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir)
    }
}
async function main() {
    mkdir()
    
    let res = []
    for (let i = 0; i < strArr.length; i ++) {
        const v = strArr[i]
        // const detail = await fetchDetail(v.url)
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        res.push({
            ...v,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
        })
    }
    
    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()