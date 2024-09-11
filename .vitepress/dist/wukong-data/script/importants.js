const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'importants'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1809428.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_2.jpg", name: "缩地青符" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_60.jpg", name: "色蕴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_59.jpg", name: "受蕴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_58.jpg", name: "想蕴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/1.jpg", name: "行蕴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/2.jpg", name: "识蕴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_62.jpg", name: "阿罗金片" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/3.jpg", name: "飞龙鳞片" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/4.jpg", name: "石之精魄" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_67.jpg", name: "佛目珠" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_11.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_66.jpg", name: "醒酒石" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_12.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_64.jpg", name: "石之厉" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_13.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_65.jpg", name: "虎之锋" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_14.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_61.jpg", name: "旧拨浪鼓" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_15.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_3.jpg", name: "如意画轴" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_16.shtml", img: "https://img1.gamersky.com/image2024/08/20240819_gmy_665_13/1_63.jpg", name: "神魂·一将" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_17.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/5.jpg", name: "神魂·二将" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_18.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/6.jpg", name: "神魂·三将" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_19.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/7.jpg", name: "神魂·四将" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_20.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/8.jpg", name: "白狐毫" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_21.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/9.jpg", name: "茧圆" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_22.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/10.jpg", name: "琴螂原体" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_23.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/11.jpg", name: "照骨镜" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_24.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/12.jpg", name: "染血绣针" },
{ url: "https://www.gamersky.com/handbook/202408/1809428_25.shtml", img: "https://img1.gamersky.com/image2024/08/20240830_gmy_665_8/13.jpg", name: "藕雹" },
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