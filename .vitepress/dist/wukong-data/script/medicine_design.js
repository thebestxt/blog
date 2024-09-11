const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'medicine_design'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1807607.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_1.jpg", name: "避凶药", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_2.jpg", name: "延寿膏", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_3.jpg", name: "坚骨药", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_4.jpg", name: "益气膏", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_5.jpg", name: "聚珍伏虎丸", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_6.jpg", name: "轻身散", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_7.jpg", name: "朝元膏", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_8.jpg", name: "加味参势丸", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_9.jpg", name: "镜中丹", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_10.jpg", name: "保命丹", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_11.jpg", name: "登仙散", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_12.jpg", name: "龙光倍力丸", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_13.jpg", name: "七返火丹", },
{ url: "https://www.gamersky.com/handbook/202408/1807607_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240829_gmy_665_1/1_14.jpg", name: "九转还魂丹", },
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