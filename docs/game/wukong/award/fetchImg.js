const axios = require('axios')
const fs = require('fs')
const awards = [
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image001_S.jpg',
        title: '全始全终',
        desc: '九九归真，难满功成。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image002_S.jpg',
        title: '下降尘凡',
        desc: '听罢老猴子的故事，该起程了。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image003_S.jpg',
        title: '灵光觉悟',
        desc: '觉中觉了悟中悟，一点灵光全保护。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image004_S.jpg',
        title: '真个壮怀',
        desc: '旧酿泡新物，壮怀奔前途！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image005_S.jpg',
        title: '捘些泥丸',
        desc: '丹药虽好，不可当饭吃！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image006_S.jpg',
        title: '新种新苗',
        desc: '田中不荒，用时不忙。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image007_S.jpg',
        title: '捶打神功',
        desc: '百炼熔炉出精钢，久战沙场成勇将。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image008_S.jpg',
        title: '黑熊烧山',
        desc: '什么不好学，你偏学放火？'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image009_S.jpg',
        title: '禅院逢友',
        desc: '长老终于等到了东土的老爷。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image010_S.jpg',
        title: '好大风呵',
        desc: '大盗不死，圣人不止。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image011_S.jpg',
        title: '沙海平浪',
        desc: '虫随鼓声来，又随浪声去。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image012_S.jpg',
        title: '胡说胡说',
        desc: '这胖和尚，输在讲话太多。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image013_S.jpg',
        title: '开眼闭情',
        desc: '眼睛生得再多，看的也是俗尘。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image014_S.jpg',
        title: '昂首绝唱',
        desc: '消磨日月，生死有缘，长长短短，各有天年。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image015_S.jpg',
        title: '无火无经',
        desc: '有命无运，祸及爹娘，烟消火散，凄凉凄凉。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image016_S.jpg',
        title: '冰来火往',
        desc: '功行两极，又快又急。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image017_S.jpg',
        title: '棋逢对手',
        desc: '没了放不下的人，就没有过不去的事。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image018_S.jpg',
        title: '万相归真',
        desc: '二心竞斗，只留其一。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image019_S.jpg',
        title: '蛙声一片',
        desc: '六只蛙，六般技，稀奇稀奇好稀奇！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image020_S.jpg',
        title: '四渎失管',
        desc: '无有因，四渎失管何故？'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image021_S.jpg',
        title: '云游有伴',
        desc: '真怪，怎的哪里都能撞见这老头？'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image022_S.jpg',
        title: '壮志未酬',
        desc: '冠我以名，报之以命！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image023_S.jpg',
        title: '六根齐聚',
        desc: '打打杀杀，到头来，还不是白忙一场？'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image024_S.jpg',
        title: '半个不少',
        desc: '魑魅魍魉，神仙佛祖都已誊录在册。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image025_S.jpg',
        title: '琳琅满目',
        desc: '四样宝贝，都姓孙了！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image026_S.jpg',
        title: '法性颇通',
        desc: '诸般术法，本来一体。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image027_S.jpg',
        title: '物各有主',
        desc: '穿戴停当，使动棍棒，一路打出去！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image028_S.jpg',
        title: '般般件件',
        desc: '天下珍奇玩好之物，尽入袋中。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image029_S.jpg',
        title: '当饭吃哩',
        desc: '拿去，拿去。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image030_S.jpg',
        title: '夹枪带棒',
        desc: '真个是行走的武库，会动的兵器谱！'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image031_S.jpg',
        title: '衣冠隆盛',
        desc: '足鞋斗笠，绣衫羽衣，无拘无束，随心所欲。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image032_S.jpg',
        title: '变化无方',
        desc: '变身化身，样样皆能。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image033_S.jpg',
        title: '饮食周全',
        desc: '异香时果，美酒美器，诸般都有，只待老友。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image034_S.jpg',
        title: '心有秘方',
        desc: '这些草头方，可做个全本矣。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image035_S.jpg',
        title: '种子齐备',
        desc: '边吃边种，多来多送。'
    },
    {
        img: 'http://img1.gamersky.com/image2024/08/20240820_qy_372_1/image036_S.jpg',
        title: '入定蒲团',
        desc: '钟灵毓秀的打坐之地，已尽收眼底。'
    }
]

function fetchAll() {
    awards.forEach(v => {
        const outputPath = `./${v.img.split('/').at(-1)}`;

        downloadImage(v.img, outputPath)
            .then(() => console.log('Image downloaded and saved successfully.'))
            .catch(error => console.error('Failed to download or save image:', error));
    })
}

async function downloadImage(imageUrl, outputPath) {
    try {
        const response = await axios({
            url: imageUrl,
            method: 'GET',
            responseType: 'stream'
        });

        // 创建写入流
        const writer = fs.createWriteStream(outputPath);

        response.data.pipe(writer);

        // 监听完成事件
        return new Promise((resolve, reject) => {
            writer.on('finish', resolve);
            writer.on('error', reject);
        });
    } catch (error) {
        console.error(`Error downloading image: ${error.message}`);
        throw error;
    }
}

fetchAll()