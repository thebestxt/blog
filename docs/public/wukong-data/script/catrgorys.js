const { downloadImage, md5 } = require('./lib.js')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const fileName = 'categorys'

const strArr = [
    { key: 'award_ps', label: '成就 PlayStation 版' },
    { key: 'namebook_small', label: '影神图 小妖' },
    { key: 'namebook_boss', label: '影神图 头目' },
    { key: 'namebook_king', label: '影神图 妖王' },
    { key: 'namebook_character', label: '影神图 人物' },
    { key: 'rubys', label: '珍玩' },
    { key: 'weapons', label: '武器' },
    { key: 'armors', label: '防具' },
    { key: 'babys', label: '法宝' },
    { key: 'changes', label: '变化' },
    { key: 'sprites', label: '精魄' },
    { key: 'gourds', label: '葫芦' },
    { key: 'wine', label: '酒' },
    { key: 'in_wine', label: '泡酒物' },
    { key: 'importants', label: '重要物事' },
    { key: 'magics', label: '法术' },
    { key: 'medicine_design', label: '丹方' },
    { key: 'seeds', label: '种子' },
    { key: 'metals', label: '材料' },
]

async function main() {
    
    let res = []
    for (let i = 0; i < strArr.length; i ++) {
        const v = strArr[i]

        res.push({
            ...v,
        })
    }
    
    fs.writeFileSync(`../dist/${fileName}.json`, JSON.stringify(res, null, 4))
}

main()