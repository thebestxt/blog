---
title: '前端面试: 如何不使用额外空间交换两个变量的值？'
description: ''
date: '2024-08-13 18:29:02'
updateDate: '2024-08-13 18:29:02'
category: 技术学习
tags: ['前端', 'JavaScript', '面试题']
---
```js
let x = 1
let y = 2
```

## 使用临时变量

> 是一般做法，不符合本题要求

```js
let temp = x
x = y
y = temp
```

## ES6 解构

```js
[y, x] = [x, y]
```

## 异或

```js
x = x ^ y       // 相当于 x + y
y = x ^ y       // 相当于 sum - y
x = x ^ y       // 相当于 sum - x
```
