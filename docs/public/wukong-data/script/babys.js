const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'babys'

const strArr = [
    { url: "https://www.gamersky.com/handbook/202408/1803424.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_4/1.jpg", name: "辟火罩" },
    { url: "https://www.gamersky.com/handbook/202408/1803424_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_4/2.jpg", name: "定风珠" },
    { url: "https://www.gamersky.com/handbook/202408/1803424_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_10/1.jpg", name: "绣花针" },
    { url: "https://www.gamersky.com/handbook/202408/1803424_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_6/1.jpg", name: "芭蕉扇" },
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
        res.push({
            // ...desc,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
            name: v.name
        })
    }

    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()