---
title: '图片边框'
description: ''
date: '2025-11-10 15:00:48'
updateDate: '2025-11-10 15:00:48'
category: 技术学习
tags: ['前端', 'CSS']
---
```css
border: 50px solid #fff;
border-image: url(./border.svg) 50 round;
```

border-image 可以分为
```css
border-source: url(./border.svg);
border-slice: 50;
border-repeat: round;
```

### border-slice 图片切割
![alt text](/uploads/frontend/image_shadow/image.png)

### border-repeat 重复方式

`round` `repeat` 

### 兼容性

兼容性特别好
