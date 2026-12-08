---
title: 'CSS 下划线动画'
description: ''
date: '2024-08-13 18:29:02'
updateDate: '2024-08-13 18:29:02'
category: 技术学习
tags: ['CSS', '前端']
---
[【CSS下划线动画【渡一教育】】](https://www.bilibili.com/video/BV1qm421N7kK?vd_source=907097ffd2cbbfe2edfd992c8d4f3dda)

<style>
    .css_dline_anim_div .css_dline_anim_class {
        background: linear-gradient(to right, #7e2f2b, #146420) no-repeat right bottom;
        background-size: 0 2px;
        transition: background-size 0.5s;
    }

    .css_dline_anim_div .css_dline_anim_class:hover {
        background-position: left bottom;
        background-size: 100% 2px;
    }
</style>
<div class="css_dline_anim_div">
    <span class="css_dline_anim_class">这个 span 中，当你鼠标移入的时候，会显示一个从左到右的下划线，同样地，当你鼠标移出时，这个下划线会向相反方向划出。</span>
</div>

**html**

```html
<div class="css_dline_anim_div">
    <span class="css_dline_anim_class">这个 span 中，当你鼠标移入的时候，会显示一个从左到右的下划线，同样地，当你鼠标移出时，这个下划线会向相反方向划出。</span>
</div>
```
**style**

```css
.css_dline_anim_div .css_dline_anim_class {
    background: linear-gradient(to right, #7e2f2b, #146420) no-repeat right bottom;
    background-size: 0 2px;
    transition: background-size 0.5s;
}

.css_dline_anim_div .css_dline_anim_class:hover {
    background-position: left bottom;
    background-size: 100% 2px;
}
```
