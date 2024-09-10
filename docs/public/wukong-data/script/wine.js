const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'wine'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1803186.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_3/1.jpg", name: "椰子酒", level: "凡品", desc: "初始解锁。可升阶为高级酒品。\n\n升阶后名称变化：【凡品-椰子酒】→【良品-椰子酒·三年陈】→【上品-椰子酒·五年陈】→【特品-椰子酒·十年陈】→【特品-椰子酒·十八年陈】→【仙品-椰子酒·三十年陈】→【神珍-猴儿酿】→【神珍-玉液】。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_3/2.jpg", name: "羔儿酿", level: "上品", desc: "第二回宝箱内解锁。可以升阶为【仙品-干和烧】" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_3/3.jpg", name: "蓝桥风月", level: "仙品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/1.jpg", name: "琼浆", level: "仙品", desc: "在第三回【小西天-极乐谷-罪业塔林】土地庙，面对土地庙往左边直走到头，与地上的采集植物互动会触发与BOSS【老人参精】的战斗，在老人参精旁边的塔后方，开启宝箱即可获得琼浆。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/2.jpg", name: "松醪", level: "特品", desc: "在击败黄眉后可以在村口申猴处购买" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/3.jpg", name: "无忧醑", level: "仙品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/4.jpg", name: "九霞清醑", level: "仙品", desc: "第四回【黄花观-金光苑】地图上拾取。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/5.jpg", name: "龙膏", level: "神珍", desc: "在第五回【火焰山-丹灶谷-翠云殿】中跟随主线剧情击败BOSS火焰山土地后，可以在前方桌子上拾取。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_4/6.jpg", name: "千日醉", level: "神珍", desc: "进入第六回后返回如意画轴在六六村村口申猴处购买。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_10.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/13.jpg", name: "玉液", level: "神珍", desc: "椰子酒升级获得。" },
{ url: "https://www.gamersky.com/handbook/202408/1803186_11.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/14.jpg", name: "干和烧", level: "仙品", desc: "羔儿酿升级获得。" },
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