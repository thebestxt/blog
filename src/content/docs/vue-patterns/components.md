---
title: '组件'
slug: 'vue-patterns/components'
---

Vue 的组件是 Vue 应用的构建区块，允许使用标记（HTML）、逻辑（JS）、样式（CSS）来构建组件。

在构建 Vue 应用时，很重要的一点是，需要理解每一个 UI 上显示的元素都是 Vue 组件的一部分。因为 Vue 应用通常都是由组件嵌套构成，形成一个分层的结构。

在构建应用时为何要设计良好的组件结构，可重用性和可维护性是其中很重要的原因。

为了能更好地理解组件，我们直接创建一个。最简单的创建一个组件的方法就是不使用构建工具（例如 Webpack），在 JavaScript 中创建一个包含 Vue 特定选项的对象。

```vue
export default {
  props: ["name"],
  template: `<h1>Hello, my name is {{ name }}</h1>`,
};
```

这个组件定义了一个 `props` 属性，接收一个单独的参数 `name`。参数用于父组件向子组件传值。

`template` 属性定义了组件的 HTML 模板。在这个例子中，模板中包含了一个 `<h1>` 标签，用于显示一条信息 `"Hello, my name is"`，并在后面连接 `name` 的参数值，使用 Vue 的双花括号语法

```vue
{{ }}
```

来渲染到页面上。

![alt text](/uploads/documents/vue-patterns/components/image-1.png)

除了像上面那样，使用普通的 JavaScript 对象来定义组件之外，更常见的方法是使用单文件组件（SFC）。单文件组件是一个特殊的 `.vue` 文件，其中包含了一个组件必要的 HTML、CSS 和 JS，就像下面这样：

```vue
<template>
  <h1>Hello, my name is {{ name }}</h1>
</template>

```

> *提示：Vue 中的单文件组件得益于一些类似于 [Vite](https://vitejs.dev/) 的构建工具。 这些工具将 `.vue` 组件编译为原始的 JavaScript 模块，进而被浏览器解析。*

## 组件：构建的基本区块

我们将通过一个简单的例子来阐述组件如何可以分割为更小的组件。观察下面的 `Tweet` 组件：

![alt text](/uploads/documents/vue-patterns/components/image-2.png)

上面的组件使用 Vue 实现出来就像下面的代码这样：

```vue
<template>
  <div class="Tweet">
    <image class="Tweet-image" :src="image.imageUrl" :alt="image.description" />
    <div class="User">
      <image class="Avatar" :src="author.avatarUrl" :alt="author.name" />
      <div class="User-name">{{ author.name }}</div>
    </div>
    <div class="Details">
      <div class="Tweet-text">{{ text }}</div>
      <div class="Tweet-date">{{ formatDate(date) }}</div>
      <!-- ... -->
    </div>
  </div>
</template>

```

观察上面的组件，你会发现它很难用。因为它的内部太耦合了，而且各个部分没办法重用。为了让组件更容易复用，我们可以将它提取为更小的组件。

![alt text](/uploads/documents/vue-patterns/components/image-3.png)

`Tweet` 作为父组件，包含了 `TweetUser` 和 `TweetDetails` 两个组件。`TweetUser` 展示用户信息，并包含了一个展示用户头像的 `TweetAvatar` 组件。`TweetDetails` 用于展示 tweet 的额外信息，例如 tweet 文本和发布日期。这时组件结构看上去就像：

:::info[译注]
tweet 貌似是作者虚构的一个类似微博的东西。
:::

![alt text](/uploads/documents/vue-patterns/components/image-4.png)

我们首先创建子组件 `TweetAvatar`，包含头像图片元素。

```vue
<template>
  <image class="Avatar" :src="author.avatarUrl" :alt="author.name" />
</template>

```

然后创建 `TweetUser` 组件，包含 `TweetAvatar` 组件和其他相关的用户信息。

```vue
<template>
  <div class="User">
    <TweetAvatar />
    <div class="User-name">{{ author.name }}</div>
  </div>
</template>

```

接下来我们创建 `TweetDetails` 组件，渲染其它的 tweet 中的信息。

```vue
<template>
  <div class="Details">
    <div class="Tweet-text">{{ text }}</div>
    <div class="Tweet-date">{{ formatDate(date) }}</div>
    <!-- ... -->
  </div>
</template>

```

最后，我们可以使用这些新创建的子组件，来简化父组件 `Tweet` 的模板结构。

```vue
<template>
  <div class="Tweet">
    <image class="Tweet-image" :src="image.imageUrl" :alt="image.description" />
    <TweetUser :author="author" />
    <TweetDetails :text="text" :date="date" />
  </div>
</template>

```

提取简化组件结构看上去是很繁琐的工作，但是提取可复用的组件让大型的应用的编码工作变得更简单。提取组件时要考虑的一个重要的标准是，如果 UI 的某个部分被多次使用（按钮 `Button`、面板 `Panel`、 头像 `Avatar`），或者是某个组件本身就足够复杂（应用 `App`、信息流 `FeedStory`、评论 `Comment`），那么此时很适合将其提取到单独的组件中。

## 响应式状态

响应式状态是 Vue 组件中的一个重要概念，可以实现动态的、响应式的用户界面。组件所渲染的用户界面会**根据响应式状态的数据变化更新而自动更新**。

在 Vue 中，我们可以使用 `ref` 函数（对于原始类型）和 `reactive()` 函数（对于引用类型）来定义响应式数据。我们来看一个计数器组件：

```vue
<template>
  <div>
    <h2>Counter: {{ count }}</h2>
    <button @click="increment">Increment</button>
    <button @click="decrement">Decrement</button>
  </div>
</template>

```

在上面的例子中，我们定义了一个响应式属性 `count`，并设置初始值 `0`。模板部分使用双花括号语法显示 `count` 当前的值。

组件的模板还包含两个按钮：`Increment` 和 `Decrement`，并通过 `@click` 指令分别绑定到 `increment()` 和 `decrement()` 方法上。在这些方法中，我们修改了响应式属性 `count` 的值。**Vue 检测到了变化，并使用新的值自动更新了组件的渲染**。

![alt text](/uploads/documents/vue-patterns/components/components-reactivity.gif)

Vue 组件中的响应式状态，对跟踪和管理数据的变化提供了一个无缝的方法，从而让构建可交互的动态的用户界面变得更加容易。

<a href="https://play.vuejs.org/#eNp9kU1TwjAQhv9KJicYPuqoJyyMihzwoI56zKWkCwTSpJMPZKbT/+4mQKkzwm277/Om7+5W9KkshzsPdERTB0UpMwcTpghJc7EjXGbWjhnNodDEZQtGo4bq+nYy1V45MCNSVYSHmtR1mqBwRBbeOa3II5eCb/ERobiBApTDV+anOk0O2CVTDmfTy6n+Y0oTTIpVmrTy46flRpSOWHC+xI4oSm0cqYiBJanJ0uiCMIqTM/oQeK6Vdcc5xgHq3HRbQhMexU6XjCekCj+P/HCXSQ+9HuJ1y9JEv2gZDI6WNDmkndA+dRbtS7EabqxWeJZoYpTrohQSzHvpBD7PKO79sDNGMyn1z2vsOeOhf+rzNfDtP/2N3Yceox8GLJgd7qDRXGZWgNsO8uzrDfZYN2Khcy+RviJ+gtXSh4wH7NmrHGO3uJh2Hs8h1OrbzvYOlD0NFYIGso58vND0yujnuHfD++jDjdL6F0qv8uU=" target="_blank" rel="noopener noreferrer">在演练场中查看代码</a>

<iframe class="vue-playground" src="https://play.vuejs.org/#eNp9kU1TwjAQhv9KJicYPuqoJyyMihzwoI56zKWkCwTSpJMPZKbT/+4mQKkzwm277/Om7+5W9KkshzsPdERTB0UpMwcTpghJc7EjXGbWjhnNodDEZQtGo4bq+nYy1V45MCNSVYSHmtR1mqBwRBbeOa3II5eCb/ERobiBApTDV+anOk0O2CVTDmfTy6n+Y0oTTIpVmrTy46flRpSOWHC+xI4oSm0cqYiBJanJ0uiCMIqTM/oQeK6Vdcc5xgHq3HRbQhMexU6XjCekCj+P/HCXSQ+9HuJ1y9JEv2gZDI6WNDmkndA+dRbtS7EabqxWeJZoYpTrohQSzHvpBD7PKO79sDNGMyn1z2vsOeOhf+rzNfDtP/2N3Yceox8GLJgd7qDRXGZWgNsO8uzrDfZYN2Khcy+RviJ+gtXSh4wH7NmrHGO3uJh2Hs8h1OrbzvYOlD0NFYIGso58vND0yujnuHfD++jDjdL6F0qv8uU=" title="Vue 演练场" loading="lazy"></iframe>

## 总结

本文主要简单介绍了组件的概念。在其它文章和指南中，我们将深入了解 Vue 和 Vue 组件的常见并且至关重要的设计模式，这其中包括但不限于：

+ [使用 `<script setup>` 语法](/documents/vue-patterns/script-setup/)
+ [使用组合式函数来复用状态逻辑](/documents/vue-patterns/composables/)
+ [使用 provide/inject 传递数据进入多层组件](/documents/vue-patterns/provide-inject/)
+ [了解应用范围内的状态管理](/documents/vue-patterns/state-management/)
+ [使用动态组件，动态地在组件间切换](/documents/vue-patterns/dynamic-components/)
+ [使用 JSX 渲染组件模板](/documents/vue-patterns/render-functions/)
+ 以及更多

## 扩展阅读
+ [组件基础 | Vue 文档](https://cn.vuejs.org/guide/essentials/component-basics.html)
+ [响应式基础 | Vue 文档](https://cn.vuejs.org/guide/essentials/reactivity-fundamentals.html)
