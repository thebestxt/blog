---
outline: [2, 3]
---
# 浏览器渲染原理

:::info
这部分内容是【渡一教育 - WEB前端大师课 - 浏览器渲染原理】的学习笔记。
:::

## 啥叫渲染 —— Render

将 html 字符串变为屏幕上的像素信息，这个过程叫**渲染**。

<!--@include: ./code.md{1,6}-->

::: info 面试题
浏览器输入 url 到显示页面期间，都做了什么事。

1. 网络
    
    网络进程中的网络线程拿到 html。

    生成渲染任务，放入消息队列。

2. 渲染

    渲染主线程在消息队列中拿到渲染任务，进行渲染

![alt text](image-1.png)

:::

::: info 面试题
相关面试题：[浏览器是如何渲染页面的？](meeting_question#how_to_render)
:::

## 渲染时间点

![alt text](image.png)

每个阶段都有输入和输出，上一个阶段的输入会变成下个阶段的输出。

+ 输入 HTML 字符串
1. 解析 HTML
1. 样式计算
1. 布局
1. 分层
1. 绘制
1. 分块
1. 光栅化
1. 画
+ 得到像素信息

::: info 面试题
相关面试题：[浏览器是如何渲染页面的 —— 渲染时间点](meeting_question#render_time_point)
:::

## 1. 解析 HTML —— Parse HTML

总的来说，就是将 HTML 转化为两棵树：DOM 树和 CSSOM 树。

![alt text](image-2.png)

### DOM 树

![alt text](image-3.png)

<!--@include: ./code.md{8,19}-->

DOM 树是在 C++ 中的对象，DOM 树的 JS 对象是为了能方便地方位 C++ 中的 DOM 树。

### CSSOM 树

![alt text](image-4.png)

+ HTML 中有哪些样式
    + 内部样式表 `<style>`
    + 外部样式表 `<link...>`
    + 内联样式表 `<div style...`
    + 浏览器默认样式表

> p 元素、div 元素独占一行，等默认行为，是因为浏览器默认样式。

除了浏览器默认样式，JS 都能操作。平时操作最多的是内联样式。`dom.style`。

另外两个样式可以用下面的方式操作。

<!--@include: ./code.md{21,58}-->

使用这种方式甚至可以添加样式。

<!--@include: ./code.md{60,63}-->

![alt text](image-5.png)

这种做法的好处是不会在标签中体现，而是直接操作样式表。

+ 为什么要转换为 DOM 和 CSSOM 树
    + 为了后续不需要再操作字符串
    + 为 JS 操作 DOM 和 CSSOM 提供支持

### HTML 过程解析过程中遇到 CSS 怎么办

预解析线程快速浏览文档，遇到 CSS 后交给网络进程去下载，下载完成后交给主线程处理。

CSS 不会阻塞主线程。

![alt text](image-6.png)

::: info 面试题
[HTML 过程解析过程中遇到 CSS 怎么办? 解析 HTML。](./meeting_question.md#parse_html)
:::

### HTML 解析过程中遇到 JS 怎么办

主线程暂停一切，等待下载完成后，将 JS 脚本放到 v8 引擎中执行完毕。

![alt text](image-7.png)

::: info 为什么会这样
因为 JS 可能会修改当前 DOM 树。
:::

::: info 面试题
[HTML 解析过程中遇到 JS 怎么办? 解析 HTML。](./meeting_question.md#parse_html)
:::

::: info 思考
+ 为什么 JS 没有生成树？

    + JS 执行一遍就完事了，不需要。
    + DOM 和 CSSOM 都是给 JS 用的。
:::

## 2. 样式计算 —— Recalculate Style

将计算后的 CSS 属性放到 DOM 树上，得到带有最终样式的 DOM 树。

![alt text](image-8.png)

CSS 属性值的计算过程就是在这一步发生的。

:::info 相关内容 —— [CSS 属性值的计算过程](./css_calc.md)
+ 层叠
+ 继承
+ ...
:::

:::info 相关内容 —— 视觉格式化模型
+ 盒模型
+ [包含块](./css_include_block.md)
+ 流式布局
+ 浮动布局
+ BFC
+ ...
:::

### 最终样式

就是计算后的样式（Computed Style），每个元素的所有的 CSS 属性都必须有值。

在【浏览器 F12 - 元素 - 点击一个元素 - 计算样式（Computed） - 勾选全部显示（Show all）】中可以看到。

![alt text](image-9.png)

在计算过程中，有的值会变化。例如在样式表中设置的 `em`，计算后都会变成 `px`。例如我们在页面上为一个元素设置相对大小的字号。

![alt text](image-10.png)

我们可以在 Computed 中看到已经计算为了绝对尺寸。

![alt text](image-11.png)

![alt text](image-12.png)

### 获取计算后的样式

<!--@include: ./code.md{65,1085}-->

:::info 面试题
[样式计算具体步骤](./meeting_question.md#computed_style)
:::


## 3. 布局 —— Layout

根据 DOM 树中的样式，计算出每个节点的尺寸和位置。

![alt text](image-13.png)

这个过程很复杂，因为页面上元素之间是会互相影响的。

### 尺寸

因为有的元素宽高是相对的，所以在上一步样式计算中是不会进行宽高的计算的。在当前这步才能计算。

### 位置

相对包含块的位置。

### DOM 树和 Layout 树不一定是一一对应的

因为 Layout 树是找到每个节点的几何信息的，所以有些隐藏的节点是不会在 Layout 树中的。

#### DOM 树中存在但布局树中不存在的
+ `head`
+ `display:none`

#### DOM 树中不存在但布局树中存在的
+ `::before` 伪元素

#### `head` 节点为什么是隐藏的
+ 浏览器默认样式中让 `head` 隐藏

#### 匿名行盒块盒

![alt text](image-14.png)

+ 内容必须在行盒中
+ 行盒和块盒不能相邻
+ 布局树会添加匿名行盒和块盒
(这三条是 w3c 说的。)

### 布局树不是 DOM 对象

布局树是 C++ 对象，JS 操作不到。

:::info 面试题

[怎么进行布局的 —— 布局](./meeting_question.md#layout)

:::

## 4. 分层 —— Layer

分层是现代浏览器新引入的机制。为了只更新频繁变动的部分。

![alt text](image-16.png)

在【浏览器 F12 - 右上角三个点 - 更多工具（More tools）- 图层（Layers）】中。

![alt text](image-15.png)

浏览器内部有分层策略，不需要我们关心。有些跟堆叠上下文相关的 CSS 属性会影响到分层。

+ `z-index`
+ `opacity`
+ `transform`

不是一定会有影响，只是会影响浏览器的决策。

有一个特殊的 CSS 属性 `will-change`，会影响分层决策。如果某个元素会频繁变化，但浏览器还没为其单独分层，可以使用这个属性让浏览器把它单独分层。

<!--@include: ./code.md{1091,1093}-->

:::info 面试题

[分层](./meeting_question#layer)

:::

## 5. 绘制 —— Painted

![alt text](image-17.png)

生成绘制指令。例如

+ 将笔尖移动到 10, 30
+ 画一个 200 * 300 的矩形 
+ 使用红色填充
+ 将笔尖移动到 ...


类似 canvas，实际上 canvas 中用的就是浏览器内核中的绘制指令。

**渲染主线程的工作到此为止了，剩余步骤交给其它线程处理。**

![alt text](image-18.png)

:::info 面试题
[绘制](./meeting_question.md#paint)
:::

## 6. 分块 —— Tiling

将每一层都划分为小的区域，按优先级处理。

### 优先级

先画视口附近的块。

### 多线程处理

合成线程做分块，启动更多线程一起处理。

![alt text](image-19.png)

可以使用系统工具（Mac 系统的活动监视器）来查看。

![alt text](image-20.png)

:::info 面试题
[分块](./meeting_question.md#tiling)
:::

## 7. 光栅化 —— Raster

将每个块变成位图。

会优先处理视口附近的块。

![alt text](image-21.png)

光栅化过程中会使用 GPU 进行加速。

![alt text](image-23.png)

![alt text](image-22.png)

:::info 面试题
[光栅化](./meeting_question.md#raster)
:::

## 8. 画 —— Draw

将每个块按照指引信息（quad）交给 GPU 进程，GPU 进程将其交给硬件（显卡），最终呈现。

![alt text](image-24.png)

### 为什么要在 GPU 进程中中转

而不是直接交给硬件呢？

因为渲染主线程和合成进程都在渲染进程中，是沙盒环境，而找硬件是系统调用。因此浏览网页过程中不会导致计算机遭受攻击。

### transform 是在这步才进行处理的

因为 transform 是在 GPU 中进行矩阵变换。

### transform 为什么效率高

GPU 处理矩阵变换快

:::info 面试题
[画](./meeting_question.md#draw)
:::

## 完整过程

![alt text](image-25.png)

+ 解析 html
    生成 dom 树和 cssom 树
+ 计算样式
    让每个 dom 得到最终样式
+ 布局
    计算每个 dom 节点的几何信息

    布局树和 dom 树不一样，不能一一对应
+ 分层
    为了提高后续的渲染效率，把页面分为图层，单独进行绘制
+ 绘制
    产生绘制指令
+ 分块
    绘制指令交给合成线程进行分块
+ 光栅化
    对每个层的每个小块进行光栅化，输出位图。优先处理视口附近的小块。
+ 画
