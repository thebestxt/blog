const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'namebook_boss'
const strArr = [

{ url: "https://www.gamersky.com/handbook/202408/1803328.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_1.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_2.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_3.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_4.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_9.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_5.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_6.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_7.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_1.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_2.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_8.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_3.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_55.shtml", img: "https://img1.gamersky.com/image2024/08/20240820_gmy_665_1/1_28.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_11.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_4.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_5.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_6.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_7.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_8.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_12.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_9.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_10.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_11.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_13.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_1/1_10.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_12.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_13.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_27.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_14.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_28.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_15.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_29.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_16.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_30.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_17.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_31.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_18.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_32.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_19.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_33.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_20.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_34.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_21.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_35.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_22.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_36.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_23.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_37.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_24.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_38.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_25.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_39.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_26.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_40.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_27.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_41.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_28.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_42.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_29.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_43.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_30.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_44.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_31.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_45.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_32.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_46.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_33.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_47.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_34.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_48.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_35.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_49.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_36.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_50.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_37.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_51.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_38.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_52.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_39.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_53.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_40.jpg" },
{ url: "https://www.gamersky.com/handbook/202408/1803328_54.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_1/1_41.jpg" },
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