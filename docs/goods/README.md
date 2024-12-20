## 图片压缩

```shell
npm install sharp
```

```js
const sharp = require('sharp')

const fs = require('fs')

const ls = fs.readdirSync('.')
ls.forEach(v => {
    const ext = v.split('.').at(-1)
    if (['JPG'].includes(ext)) {
        console.log(`正在压缩 ${v}`)
        sharp(v)
          .jpeg({ quality: 50 })
          .toFile(`compress/compress-${v}`, (err, info) => {
            if (err) {
              console.error(err);
              return;
            }
            console.log(`Image compressed. Size: ${info.size}`);
          });
    }
})
```