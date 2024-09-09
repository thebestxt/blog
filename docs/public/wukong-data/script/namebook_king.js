const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'namebook_king'
const strArr = [

{ url: "https://www.gamersky.com/handbook/202408/1803371.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_1.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_1.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_4.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_2.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_3.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_5.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_6.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_2.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_3.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_4.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_7.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_8.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_9.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_10.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_11.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_11/1_12.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_5.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_6.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_7.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_8.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_9.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_10.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_11.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_12.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_13.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803371_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240827_gmy_665_9/1_14.jpg" },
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