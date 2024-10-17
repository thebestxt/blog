/**
 * 生成数据脚本
 * 
 * 每次备份流程
 * 1. 将一个目录下的全部文件上传到七牛云
 * 2. 修改下面的变量
 * 3. 在 node.js 环境下，进入目录 docs/album_backup 执行 `node generate.js`
 *      是否考虑加入 npm 命令？ npm run album
 */

/**
 * 本次工作目录
 * 本地目录，脚本会获取该目录下全部文件
 * 
 * /Volumes/XTDisk/ergou_album_backup/ergoubackup20240831
 */
const workPath = '/Volumes/XTDisk/ergou_album_backup/ergoubackup20240831'
/**
 * 本次上传的七牛云空间前缀
 * 会填入生成的 url 中
 * 
 * xt-image-space/album_backup/ergou/20240831
 */
const qiniuUrlPrefix = '/album_backup/ergou/20240831'

/**
 * 上传到七牛云之后访问域名
 * 没啥问题的话应该不会变
 * 
 * https://image-space.thebestxt.cc
 */
const qiniuHost = 'https://image-space.thebestxt.cc'

/**
 * 生成的 json 文件名
 */
const jsonFileName = 'ergou20240831'

const fs = require('fs')

async function main() {
    const lsRes = fs.readdirSync(workPath).filter(v => v.indexOf(".") > 0)
    const res = lsRes.map(v => `${qiniuHost}${qiniuUrlPrefix}/${v}`)
    const fileName = `data/${jsonFileName}.json`
    if (fs.existsSync(fileName)) {
        console.log(`${fileName} 已经存在，避免丢数据，不允许覆盖`)
        return
    }
    fs.writeFileSync(fileName, JSON.stringify(res))
    console.log(`完成，本次处理了 ${res.length} 个`)
}

async function listTypes() {
    const lsRes = fs.readdirSync(workPath).filter(v => v.indexOf(".") > 0)
    const res = {}
    lsRes.forEach(v => {
        const ext = v.split('.').at(-1)
        if (res[ext]) {
            res[ext] ++
        } else {
            res[ext] = 1
        }
    })
    console.log('检查扩展名类型结果如下：', res)    
}
// main()

listTypes()
