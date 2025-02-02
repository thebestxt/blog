const path = require('path')
const sharp = require('sharp')
const SparkMD5 = require('spark-md5')

console.log(`workdir: ${__dirname}`)

const sourceDir = path.join(__dirname, 'source')
const distDir = path.join(__dirname, 'dist')

const fs = require('fs')
const ls = fs.readdirSync(sourceDir)
ls.forEach(v => {
    const ext = v.split('.').at(-1)
    if (['jpeg', 'JPG', 'jpg', 'png', 'JPEG', 'HEIF'].includes(ext)) {
        console.log(`正在压缩 ${v}`)
        sharp(path.join(sourceDir, v))
        /**
         * 50: 22M -> 4M
         * 30: 22M -> 1.8M
         * 20: 22M -> 1M
         */
          .jpeg({ quality: 20 })
          .toFile(path.join(distDir, SparkMD5.hash(v) + '.' + ext), (err, info) => {
            if (err) {
              console.error(err);
              return;
            }
            console.log(`Image compressed. Size: ${info.size}`);
          });
    }
})