---
title: 'webpack 优化项'
description: ''
date: '2025-02-01 17:46:38'
updateDate: '2025-02-01 17:46:38'
category: 技术学习
tags: ['前端', 'JavaScript', 'Vue', 'webpack']
---
+ 代码压缩 `terser-webpack-plugin`
+ 代码分割 `optimization.splitChunks`
+ 摇树优化 `optimization.usedExports`
+ 构建优化：
    + 并行构建 `thread-loader`, `happypack`
    + 缓存 `babel-loader`
+ 预加载懒加载：使用懒加载来按需加载非关键资源，使用预加载提前加载关键资源。
+ 优化图片资源 `url-loader`, `file-loader`
+ 提取 CSS 代码 `MiniCssExtraPlugin`
