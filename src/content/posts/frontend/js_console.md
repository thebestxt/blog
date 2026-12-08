---
title: 'console'
description: ''
date: '2024-10-21 15:33:46'
updateDate: '2024-10-21 15:33:46'
category: 技术学习
tags: ['前端', 'JavaScript']
---
## console.debug、console.log、console.info

对信息进行分类。

在 safari 中 info 有特殊样式。

## console.table

使用表格输出

![alt text](/uploads/frontend/js_console/image-7.png)

## console.group

```js
console.group('group1')
console.log(1)
console.log(2)
console.log(3)
console.groupEnd('group1')
```

![alt text](/uploads/frontend/js_console/image-8.png)

## console.dir

展现对象结构。

![alt text](/uploads/frontend/js_console/image-9.png)

![alt text](/uploads/frontend/js_console/image-10.png)

## console.time、console.timeEnd

```js
console.time('loop')
const start = Date.now()
while(Date.now() - start < 2000) {}
console.timeEnd('loop')
```

![alt text](/uploads/frontend/js_console/image-11.png)

## console.count
