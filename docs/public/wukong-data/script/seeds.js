const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'seeds'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1807939.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "龙胆" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "碧藕" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "漱玉花" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "火铃草" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "地涌金莲" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "树珍珠" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/1.jpg", name: "甘草" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/2.jpg", name: "千年人参" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/2.jpg", name: "交梨" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/3.jpg", name: "火枣" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/3.jpg", name: "猴头菌" },
{ url: "https://www.gamersky.com/handbook/202408/1807939_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_2/3.jpg", name: "九叶灵芝草" },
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