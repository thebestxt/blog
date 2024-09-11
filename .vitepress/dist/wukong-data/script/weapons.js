const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'weapons'

const strArr = [

{ url: "https://www.gamersky.com/handbook/202408/1803625.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_1.jpg", name: "柳木棍", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_2.jpg", name: "铜云棒", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_3.jpg", name: "鳞棍·双蛇", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_4.jpg", name: "兽棍·熊罴", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_5.jpg", name: "出云棍", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_6.jpg", name: "鳞棍·蟠龙", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_7.jpg", name: "兽棍·貂鼠", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_8.jpg", name: "鳞棍·亢金", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_9.jpg", name: "楮白枪", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_10.jpg", name: "飞龙宝杖", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_3/1_11.jpg", name: "狼牙棒", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_1/1.jpg", name: "几丁棍", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_1/2.jpg", name: "昆棍·蛛仙", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_1/3.jpg", name: "昆棍·百眼", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_3/1.jpg", name: "业火杖", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_3/2.jpg", name: "兽棍·金睛", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_1.jpg", name: "如意金箍棒", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_2.jpg", name: "三尖两刃枪", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_3.jpg", name: "飞龙棍", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_4.jpg", name: "昆棍·通天", },
{ url: "https://www.gamersky.com/handbook/202408/1803625_21.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/1.jpg", name: "混铁棍", },
]

const descrStrArr = [
{ url: "https://www.gamersky.com/handbook/202409/1812727.shtml", name: '柳木棍' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_2.shtml", name: '铜云棒' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_3.shtml", name: '鳞棍·双蛇' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_4.shtml", name: '出云棍' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_5.shtml", name: '兽棍·熊罴' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_6.shtml", name: '兽棍·貂鼠' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_7.shtml", name: '鳞棍·亢金' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_8.shtml", name: '鳞棍·蟠龙' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_9.shtml", name: '几丁棍' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_10.shtml", name: '楮白枪' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_11.shtml", name: '狼牙棒' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_12.shtml", name: '昆棍·蛛仙' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_13.shtml", name: '昆棍·百眼' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_14.shtml", name: '昆棍·通天' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_15.shtml", name: '业火杖' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_16.shtml", name: '混铁棍' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_17.shtml", name: '兽棍·金睛' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_18.shtml", name: '飞龙宝杖' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_19.shtml", name: '三尖两刃枪' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_20.shtml", name: '如意金箍棒' },
{ url: "https://www.gamersky.com/handbook/202409/1812727_21.shtml", name: '天龙棍' },
]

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

async function fetchDesc(name) {
    const findItem = descrStrArr.find(v => v.name == name)
    if (!findItem) return {}

    return new Promise((resolve, reject) => {
        axios.get(findItem.url).then(res => {
            const $ = cheerio.load(res.data)

            let readyDescr = false
            let descr = ''

            let readyEffect = false
            let effect = []

            let readyFrom = false
            let from = []
            $('body').html().split("\n").forEach(v => {
                if (v.indexOf('GsWeTxt1') > -1) {
                    readyDescr = true
                    return
                }
                if (readyDescr) {
                    
                    const $$ = cheerio.load(v)
                    descr = $$.text()
                    
                    readyDescr = false
                }

                if (v.indexOf('class="GsWeTxt2">数据') > -1) {
                    readyEffect = true
                    return
                }
                if (readyEffect) {
                    const $$ = cheerio.load(v)
                    if ($$.text().indexOf('获取方式') == -1) {
                        effect.push($$.text())
                    }
                }

                if (v.indexOf('GsWeTxt2">获取方式') > -1) {
                    readyEffect = false
                    readyFrom = true
                    return
                }

                if (readyFrom) {
                    const $$ = cheerio.load(v)
                    if ($$.text().indexOf('点击进入') == -1) {
                        from.push($$.text())
                    }
                }

                if (v.indexOf('详细获取方式：<a') > -1) {
                    readyFrom = false
                    return
                }
            })


            resolve({ descr, effect, from })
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
    for (let i = 0; i < strArr.length; i++) {
        const v = strArr[i]
        const detail = await fetchDetail(v.url)
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        const desc = await fetchDesc(detail.name)
        res.push({
            ...detail,
            ...desc,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
        })
    }

    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()