const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'namebook_character'

const strArr = [
{ url: 'https://www.gamersky.com/handbook/202408/1803395.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_1.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_2.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_2.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_8.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_1.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_9.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_2.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_3.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_3.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_4.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_4.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_10.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_3.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_11.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_4.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_12.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_5.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_13.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_6.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_5.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_5.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_14.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_7.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_15.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_8.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_16.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_9.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_17.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_10.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_18.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_11.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_19.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_12.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_20.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_13.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_21.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_14.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_22.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_15.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_23.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_16.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_24.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_17.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_25.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_18.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_26.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_19.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_27.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_20.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_6.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_6.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_7.shtml', img: 'https://img1.gamersky.com/image2024/08/20240821_gmy_665_2/1_7.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_28.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_21.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_29.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_22.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_30.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_23.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_31.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_24.jpg' },
{ url: 'https://www.gamersky.com/handbook/202408/1803395_32.shtml', img: 'https://img1.gamersky.com/image2024/08/20240827_gmy_665_7/1_25.jpg' },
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
        const detail = await fetchDetail(v.url)
        const localImgFileName = `${md5(v.img)}.${v.img.split('.').at(-1)}`
        await downloadImage(v.img, `../dist/${fileName}/${localImgFileName}`)
        res.push({
            name: detail.name,
            img: `${fileName}/${localImgFileName}`,
            originUrl: v.url,
            content: detail.content
        })
    }
    
    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()