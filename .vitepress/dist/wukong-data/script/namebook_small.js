const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'namebook_small'
const strArr = [
 { url: "https://www.gamersky.com/handbook/202408/1803306.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_1.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_2.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_5.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_3.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_4.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_6.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_7.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_11.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_14.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_8.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_9.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_10.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_12.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_13.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_17.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_16.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_15.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_18.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_55.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_1.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_22.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_24.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_23.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_25.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_26.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_26.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_28.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_28.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_27.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_27.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_19.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_20.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_21.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_40.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_40.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_35.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_35.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_38.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_38.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_56.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_2.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_41.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_41.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_39.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_39.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_29.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_29.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_30.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_30.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_37.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_37.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_32.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_32.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_34.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_34.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_45.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_45.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_31.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_31.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_36.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_36.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_44.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_44.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_33.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_33.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_57.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_3.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_47.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_47.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_43.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_43.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_42.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_42.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_46.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_46.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_48.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_48.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_53.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_53.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_52.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_52.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_49.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_49.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_50.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_50.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_51.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_51.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_58.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_4.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_54.shtml", img: "https://img1.gamersky.com/image2024/08/20240821_gmy_665_3/1_54.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_59.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_5.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_60.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_6.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_61.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_7.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_62.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_8.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_63.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_9.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_64.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_10.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_65.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_11.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_66.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_12.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_67.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_13.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_68.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_14.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_69.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_15.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_70.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_16.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_71.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_17.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_72.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_18.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_73.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_19.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_74.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_20.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_75.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_21.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_76.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_22.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_77.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_23.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_78.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_24.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_79.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_25.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_80.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_26.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_81.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_27.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_82.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_28.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_83.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_29.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_84.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_30.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_85.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_31.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_86.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_32.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_87.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_33.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_88.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_34.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_89.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_35.jpg" },
 { url: "https://www.gamersky.com/handbook/202408/1803306_90.shtml", img: "https://img1.gamersky.com/image2024/08/20240828_gmy_665_4/1_36.jpg" },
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