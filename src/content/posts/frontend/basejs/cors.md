---
title: '跨域方式'
description: ''
date: '2025-02-01 17:46:38'
updateDate: '2025-02-01 17:46:38'
category: 技术学习
tags: ['前端', 'JavaScript']
---
+ 服务端配置 `Access-Control-Allow-xxx` Headers

```
Access-Control-Allow-Origin

Access-Control-Allow-Methods

Access-Control-Allow-Headers

Access-Control-Allow-Credentials
```

+ JSONP：动态获取一段 JS 然后放在 `script` 标签中加载，本质上是 `script` 标签支持跨域。

+ 使用代理服务器，通常开发过程中使用。本质是因为服务端不看跨域。
