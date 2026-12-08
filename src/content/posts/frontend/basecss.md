---
title: 'CSS 基础'
description: ''
date: '2024-04-11 01:21:09'
updateDate: '2024-04-11 01:21:09'
category: 技术学习
tags: ['前端', 'CSS']
---
CSS 叫做 **层叠样式表**，功能是针对某个或某些元素，为它们创建显示样式。

如果对同一个元素多次创建样式，则会按照 CSS 的加载顺序进行层叠。新的样式会被创建，旧的样式会被覆盖。

CSS 代码由 **选择器**、**样式名**、**样式值** 组成。

```css
selector {
    name: value;
}
```

样式名和值之间用冒号，每个样式结束后要用分号。

### 常用 CSS 属性

`margin` 外边距

`padding` 内边距

`font-size` 字号

`color` 元素颜色

`background-color` 背景色

`display` 显示方式

`width` 元素宽

`height` 元素高

`border` 边框

### CSS 值类型

1. 16 进制颜色值

```css
color: #efeff5;
```

2. 像素值

```css
width: 20px;
```

3. 指定值

```css
position: absolute;
```

4. 屏幕比例

```css
width: 100vw;
height: 100vh;
```

5. 数字

```css
opacity: 0;
z-index: 101;
```

6. 百分比

```css
width: 100%;
```

7. 相对值

```css
font-size: 3em;
```

8. RGB 颜色

rgb 三个参数分别是红色、绿色、蓝色的颜色值，0 - 255。rgb(0, 0, 0) 是黑色，rgb(255, 255, 255) 是白色。

```css
color: rgb(0, 0, 0);
```

9. RGBA 颜色

比 rgb 多了一个透明度。a 的取值范围是 0 - 1。1 是完全不透明，0是完全透明。

```css
color: rgb(0, 0, 0, 0.3);
```

10. 多参数值

```css
border: solid 1px #000;
```

### CSS 的三种使用形式

1. 内联 CSS 样式

直接写在 HTML 标签中，使用 `style` 属性

```html [index.html]
<div style="margin-left: 20px;"></div>
```

2. 内部样式

使用 `style` 标签，在页面内创建样式。

```html [index.html]
<style>
    div {
        margin-left: 20px;
    }
</style>
```

3. 外部样式

把 CSS 代码写在外部 `.css` 文件中，使用 `link` 标签引入。


```css [index.css]
div {
    margin-left: 20px;
}
```

```html [index.html]
<link rel="stylesheet" type="text/css" href="index.css">
```

## 选择器

### 简单选择器

id 选择器 `#`

class 选择器 `.`

标签选择器 `<tag>`

通用选择器 `*`

### 组合选择器

后代 ` (空格)`

子代 `>`

相邻兄弟 `+`

全部兄弟 `~`

叠加 `,`

选择 `.a` 下的全部 `.b`。

**css**

```css
.a .b {}
```

**html**

```html
<div class="a">
    <div class="b">
    </div>
    <div class="c">
        <div class="b"></div>
    </div>
</div>
```

选择 `.a` 下的第一层 `.b`。

**css**

```css
.a > .b {}
```

**html**

```html
<div class="a">
    <div class="b">这个会被选择到</div>
    <div class="c">
        <div class="b">这个不行</div>
    </div>
</div>
```


选择 `.a` 同时 `.b`。

**css**

```css
.a.b {}
```

**html**

```html
<div class="a b">
    这个可以
</div>
<div class="a">
    这个不行
</div>
<div class="a c">
    这个也不行
</div>
```

选择器可以叠加使用。例如选择全部 `class` 是 `a` 的 `<p>` 标签。

```css
p.a {}
```

### 伪类

```css
a:link {}
a:active {}
a:hover {}
```

也可以和其他选择器叠加使用。

```css
a.my-link:active {}
```

首个元素 `:first-child`

参考：[所有 CSS 伪类](https://www.w3school.com.cn/css/css_pseudo_classes.asp#:~:text=focus%20%E4%BC%AA%E7%B1%BB%E3%80%82-,%E6%89%80%E6%9C%89%20CSS%20%E4%BC%AA%E7%B1%BB,-%E9%80%89%E6%8B%A9%E5%99%A8)

### 伪元素

`::after` 在元素之后插入内容

`::before` 在元素之前插入内容

`::first-letter` 选择首字母

`::first-line` 选择首行

`::selection` 选择用户选择的部分

## 注释

```css
/* 单行注释 */

/*
    也支持
    多行
*/
```
