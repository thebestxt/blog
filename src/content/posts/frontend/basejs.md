---
title: 'JavaScript 基础'
description: ''
date: '2024-04-11 01:21:09'
updateDate: '2024-04-11 01:21:09'
category: 技术学习
tags: ['前端', 'JavaScript']
---
JavaScript 称为**脚本**，按加载顺序依次执行。

### JavaScript 加载方式

1. 页面内部 `<script>` 标签

```html
<script>
    alert('Hello')
</script>
```

2. 使用 script 标签引入外部文件

JavaScript 文件使用 `.js` 后缀。

**index.js**

```javascript
alert('Hello')
```

**index.html**

```html
<script src="./index.js"></script>
```
