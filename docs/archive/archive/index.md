# 旧博客归档

旧博客归档创建于 2024年03月14日19:17:08，在这个时间点之前的博客都被归档过来了。

归档用的脚本是

```javascript
const sqlite3 = require('sqlite3').verbose();  
const fs = require('fs')

// 打开数据库文件  
let db = new sqlite3.Database('./hikari2.backup.sqlite', (err) => {  
  if (err) {  
    return console.error(err.message);  
  }  
  console.log('Connected to the SQLite database.');  
  
  const pathExist = fs.existsSync(`./dist`)
  if (pathExist) {
    fs.rmdirSync('./dist')
  }
  fs.mkdirSync('./dist')
  const pathExist2 = fs.existsSync(`./public`)
  if (pathExist2) {
    fs.rmdirSync('./public')
}
fs.mkdirSync('./public')
  // 执行SQL查询  
  db.all('SELECT * FROM hikari2_blog where site = 11 and is_del = 0; ', [], (err, rows) => {  
    if (err) {  
      throw err;  
    }

    let sidebar = []
    rows.forEach((row) => {  
        const pathExist = fs.existsSync(`./dist/${row.id}`)
        console.log('pathExist:', pathExist);
        if (!pathExist) {
            fs.mkdirSync(`./dist/${row.id}`)
        }
        fs.writeFileSync(`./dist/${row.id}/index.md`, `---\nlastUpdated: '${row.create_time}'\n---\n\n# ${row.title}\n\n${row.content_md}`)

        sidebar.unshift({ text: `${row.id}: ${row.title}`, link: `${row.id}/` },)
        fs.writeFileSync(`./sidebar.js`, JSON.stringify(sidebar))
        
    });  
  }); 
  
  db.all('SELECT * FROM hikari2_source where is_del = 0; ', [], (err, rows) => {  
    if (err) {  
      throw err;  
    }  
    rows.forEach((row) => {
        const base64Data = row.base64.replace(/^data:image\/png;base64,/, "");  
  
        // 创建Buffer实例  
        const buffer = Buffer.from(base64Data, 'base64')

        fs.writeFileSync(`./public/${row.id}.png`, buffer)
    });  
  });  
});  


  
// 当不再需要数据库连接时，关闭它  
db.close((err) => {  
  if (err) {  
    return console.error(err.message);  
  }  
  console.log('Close the database connection.');  
});
```

博客那边还没删档，因为目前还觉得两边概念不同。知识库这边目前准备放一些体系化的学习笔记，另一边还是放技术学习的随笔记录。所以就先这样子了。

由于暂时是这样子，所以归档没有做得特别完美。至少已知很多使用 Hexo 编写的博文都显示不出来图片。每一篇归档的博客文章都带了 id，可以使用下面的 url 来访问博客原文。

```javascript
https://xtzero.me/post/${id}
```