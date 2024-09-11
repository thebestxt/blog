const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'metals'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1809664.shtml", img: "https://img1.gamersky.com/image2024/08/20240831_gmy_665_5/1.jpg", name: "虹霓云绦" },
{ url: "https://www.gamersky.com/handbook/202408/1809664_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240831_gmy_665_5/2.jpg", name: "先天锟钢" },
{ url: "https://www.gamersky.com/handbook/202408/1809664_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240831_gmy_665_5/3.jpg", name: "虚空结" },
{ url: "https://www.gamersky.com/handbook/202408/1809664_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240831_gmy_665_5/4.jpg", name: "细金线" },
{ url: "https://www.gamersky.com/handbook/202408/1809664_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240831_gmy_665_5/5.jpg", name: "金趁心" },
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