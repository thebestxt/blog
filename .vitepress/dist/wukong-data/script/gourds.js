const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'gourds'
const strArr = [
{ url: "https://www.gamersky.com/handbook/202408/1803458.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_1.jpg", name: "燃葫芦", level: "特品", desc: "" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_2.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_2.jpg", name: "宝莲玉葫芦", level: "特品", desc: "解锁【如意画轴】后，在六六村村口从申猴处购买。也可以在申猴处升阶为【玉观音葫芦】。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_3.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_3.jpg", name: "争先红葫芦", level: "上品", desc: "预购奖励（未通过预购奖励获得时，可以通过马天霸支线与马天霸在前三个章节对话来获得）" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_4.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_4.jpg", name: "五鬼葫芦", level: "上品", desc: "在虎伥拨浪鼓支线中击败BOSS疯虎后，开启疯虎身后的宝箱获得。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_5.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_5.jpg", name: "老葫芦", level: "凡品", desc: "初始解锁，之后在如意画轴中的申猴处可以升阶成更高品质的葫芦，每次升阶之后名字会变，葫芦都是同一个。\n\n升阶后名称变化：【凡品-老葫芦】→【良品-药葫芦】→【上品-仙药葫芦】→【特品-药王葫芦】→【仙品-药师佛葫芦】→【神珍-上清宝葫芦】。\n\n※【神珍-上清宝葫芦】需要特殊方法才能升阶（完成葫芦道人的支线），具体方法可以在本文翻至特定页面查看。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_6.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_6.jpg", name: "妙仙葫芦", level: "仙品", desc: "在第四章【绝想崖】击败【右手虫】后，即可在【如意画轴】中的六六村村口【申猴】处解锁购买，左手的材料需要击败第四章的BOSS【波里个波】。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_7.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_7.jpg", name: "湘妃葫芦", level: "仙品", desc: "位于盘丝洞内五个宝箱中的其中一个里。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_8.shtml", img: "https://img1.gamersky.com/image2024/08/20240823_gmy_665_9/1_8.jpg", name: "彩玉葫芦", level: "特品", desc: "在第四回盘丝洞找到并揭开三张紫色符纸（花间桥、绝想崖、堕龙壁），前往黄花观，从【金光苑】土地庙往上山一侧走，不要进入天王殿，沿着唯一的路上山，到岔路口后左转继续沿路下坡，走到底击败BOSS黑手道人，即可进入【隐·紫云山】。在【隐·紫云山】击败BOSS毒敌大王即可获得此葫芦。\n\n※注意，一定要在打BOSS晦月魔君之前打毒敌大王，否则会错过毒敌大王掉落的材料和道具。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_9.shtml", img: "https://img1.gamersky.com/image2024/08/20240825_gmy_665_8/1.jpg", name: "上清宝葫芦", level: "神珍", desc: "将初始的【凡品-老葫芦】在黑风山/六六村申猴处升到满阶。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_10.shtml", img: "https://img1.gamersky.com/image2024/08/20240826_gmy_665_3/1_19.jpg", name: "乾坤彩葫芦", level: "神珍", desc: "进入第六回后返回如意画轴在六六村村口申猴处购买。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_11.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/11.jpg", name: "青田葫芦", level: "仙品", desc: "在二周目解锁所有影神图词条后返回如意画轴在六六村村口申猴处购买。" },
{ url: "https://www.gamersky.com/handbook/202408/1803458_12.shtml", img: "https://img1.gamersky.com/image2024/09/20240909_gmy_665_2/12.jpg", name: "玉观音葫芦", level: "仙品", desc: "宝莲玉葫芦升满阶变为玉观音葫芦。" },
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