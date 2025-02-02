const path = require('path')
const qiniu = require('qiniu')
const fs = require('fs')
const qiniuConf = require(path.join(__dirname, 'qiniu.js'))

console.log(`workdir: ${__dirname}`, 'qiniuConf', qiniuConf)

const distDir = path.join(__dirname, 'dist')
const mac = new qiniu.auth.digest.Mac(qiniuConf.ak, qiniuConf.sk)
const ls = fs.readdirSync(distDir)
const spaceName = 'xt-image-space'
const qiniuDir = 'website/photos'

let res = []

Promise.all(ls.map(v => {
    const ext = v.split('.').at(-1)
    if (['jpeg', 'JPG', 'jpg', 'png', 'JPEG', 'HEIF'].includes(ext)) {
        console.log(`正在上传 ${v}`)
        const options = {
            scope: `${spaceName}:${qiniuDir}/${v}`,
            force: true
        }
        const putPolicy = new qiniu.rs.PutPolicy(options)
        const uploadToken = putPolicy.uploadToken(mac)
        const config = new qiniu.conf.Config()

        return _upload({
            uploadToken,
            filename: v,
            filepath: path.join(distDir, v),
            config
        }).then(uploadRes => {
            res.push({
                title: '',
                describe: '',
                url: uploadRes.data.key.replaceAll('website/photos/', '')
            })

            console.log('upload success', uploadRes)
        })
    }
})).then(_res => {
    if (res.length > 0) {
        const outputJsonPath = path.join(__dirname, `data_${new Date().getTime()}.json`)
        fs.writeFileSync(outputJsonPath, JSON.stringify(res))
        console.log('本次上传的 JSON 已经保存到了：', outputJsonPath)
    }
})

async function _upload({ uploadToken, filename, filepath, config }) {
    const formUploader = new qiniu.form_up.FormUploader(config)
    const putExtra = new qiniu.form_up.PutExtra()
    const key = `${qiniuDir}/${filename}`
    // 文件上传
    return new Promise((resolve, reject) => {
        formUploader.putFile(uploadToken, key, filepath, putExtra)
            .then(({ data, resp }) => {
                if (resp.statusCode === 200) {
                    resolve({
                        res: 'ok',
                        data
                    });
                } else {
                    resolve({
                        res: 'err',
                        code: resp.statusCode,
                        data
                    })
                }
            })
            .catch(err => {
                resolve({
                    res: 'err',
                    err
                })
            })
    })
}