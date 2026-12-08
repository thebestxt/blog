---
title: 'JS 中的引用传递'
description: ''
date: '2024-08-13 18:29:02'
updateDate: '2024-08-13 18:29:02'
category: 技术学习
tags: ['前端', 'JavaScript']
---
[【JS真的有引用传递吗【渡一教育】】](https://www.bilibili.com/video/BV1DT421a7Cf?vd_source=907097ffd2cbbfe2edfd992c8d4f3dda)

引用传递：看是否有独立的内存空间。a 和 b 共用同一个内存空间。

ES6 之后只有一个引用传递 —— 模块导入导出

```javascript
export let a = 1

import { a } from '...'
```

此时在 a 模块中改动 a，引入的 a 也会跟着变。就算 import as 也不行。
