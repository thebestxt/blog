<script setup>
    import VuePlayground from './VuePlayground.vue'
</script>

# 容器/展示模式

2015 年，Dan Abramov 写了一篇标题为 [展示和容器组件](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0) 的文章，改变了很多开发者在 React 中组件架构的思考方式。他引入了一种新的模式，这种模式将组件分为了两类：

1. **展示组件（或哑组件、无状态组件）：**这类组件只关注元素如何展示。它们不关心数据如何加载如何变化，只通过 props 接收数据和回调方法。

2. **容器组件（或智能组件）：**它们关心一切如何运作。它们向展示组件或其它的容器组件提供数据和具体的行为。

虽然这种模式主要用在 React 上，但这其中的基本原理很快被其它库或框架以各种形式采用。

Dan 提供的这种组件分类方式提供了一种更清晰并可扩展的方式来构建 JavaScript 应用。通过明确定义不同类型的组件的职责，开发者可以确保展示组件和容器组件各司其职，具有更好的可复用性。如果我们需要改变某些组件的外观（例如按钮的外观），我们可以在不触及应用程序逻辑的情况下达成修改的目的。相反地，如果我们需要改变数据流向或是具体的处理逻辑，我们也可以保持展示组件中的逻辑不变，从而确保 UI 保持一致。


然而，随着 React 中的 [hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) 和 Vue 3 中 [组合式 API](https://cn.vuejs.org/guide/extras/composition-api-faq.html) 的出现，展示组件和容器组件的界限变得越来越模糊。 Hooks 和组合式 API 开始允许开发者封装和复用状态和逻辑，而不必局限于基于类的组件或者是选项式 API。因此容器/展示模式不需要再像以前那样严格遵守了。话虽如此，我们仍然需要在本文中花一些时间来讨论一下这个模式，因为它在某些时候仍然很有用。

<hr/>

我们接下来要创建一个应用程序，获取 6 张狗狗图片，并将图片渲染到屏幕上。

![alt text](image-8.png)

为了遵循容器/展示模式，我们希望通过将这个过程分为两部分，以此达成关注点分离：

1. **展示组件：**它关注数据是**如何**展示给用户的。在这个例子中，就是狗图片的渲染。

2. **容器组件：**它关注展示给用户**什么**数据。在这个例子中，就是狗图片的获取。

<video width="100%" src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-40_af2vga.mp4" autoplay="" controls="" playsinline="" loop="" poster="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-40_af2vga.jpg"><source src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-40_af2vga.mp4" type="video/mp4"></video>

使用 `应用程序逻辑` 获取狗狗图片，然而显示图片仅仅是用 `视图` 来处理。

## 展示组件

展示组件通过 `props` 获取到数据。它的主要功能就是按照我们期望的方式，简单地 `显示它得到的数据`，包括使用什么样的样式来显示，但不需要对数据进行修改。

我们看一下这个现实狗狗图片的例子。当渲染狗狗图片时，我们仅需要将从接口中获取到的狗狗图片映射在组件上，并渲染它们。为此，我们可以创建一个 `DogImages` 组件，它通过 props 接收数据，并为用户呈现接收到的数据。

:::code-group

```vue [DogImages.vue]
<template>
  <img v-for="(dog, index) in dogs" :src="dog" :key="index" alt="Dog" />
</template>

<script setup>
  import { defineProps } from "vue";
  const { dogs } = defineProps(["dogs"]);
</script>
```
:::

`DogImages` 组件被视为一个展示组件。展示组件通常是无状态的，它们不具备自己的组件状态，除非它们的 UI 需要一个状态来保存与 UI 相关的数据。它们接收到的数据并不会被它们修改。

展示组件从 **容器组件** 中收到它们的数据。

## 容器组件

容器组件的主要作用是向展示组件 **传递** 它们所需的 **数据**。容器组件不会渲染任何组件，除了那些需要当前容器组件中的数据的展示组件。因为容器组件不渲染任何视图，所以它们通常也不会包含任何的样式。

在我们的例子中，我们想要向 `DogImages` 这个展示组件传递狗狗图片。

In our example, we want to pass dog images to the `DogsImages` presentational component. Before being able to do so, we need to fetch the images from an external API. We need to create a **container component** that fetches this data, and passes this data to the presentational component `DogImages` to display it on the screen. We’ll call this container component `DogImagesContainer`.

```vue
<!-- DogImagesContainer.vue -->

<template>
  <DogImages :dogs="dogs" />
</template>

<script setup>
  import { ref, onMounted } from "vue";
  import DogImages from "./DogImages.vue";

  const dogs = ref([]);

  onMounted(async () => {
    const response = await fetch(
      "https://dog.ceo/api/breed/labrador/images/random/6"
    );
    const { message } = await response.json();
    dogs.value = message;
  });
</script>
```

Combining these two components together makes it possible to separate handling application logic from the view.

<video width="100%" src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056519/patterns.dev/jspat-45_budnfb.mp4" autoplay="" controls="" playsinline="" loop="" poster="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056519/patterns.dev/jspat-45_budnfb.jpg"><source src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056519/patterns.dev/jspat-45_budnfb.mp4" type="video/mp4"></video>

This in a nutshell is the container/presentational pattern. When integrating with state management solutions like [Pinia](https://pinia.vuejs.org/), the container components can be leveraged to interact directly with the store, fetching or mutating the state as needed. This allows the presentational components to remain pure and unaware of the broader application logic, focusing only on rendering the UI based on the props they receive.

<VuePlayground src="https://codesandbox.io/embed/container-presentational-1-p7xssh"></VuePlayground>

## omposables

> Do read the [Composables](./composables) guide for a deep-dive into understanding composables.

In many cases, the container/presentational pattern can be replaced with composables. The introduction of composables made it easy for developers to add statefulness **without needing a container component to provide that state**.

Instead of having the data fetching logic in the `DogImagesContainer` component, we can create a composable that fetches the images, and returns the array of dogs.

```javascript
import { ref, onMounted } from "vue";

export default function useDogImages() {
  const dogs = ref([]);

  onMounted(async () => {
    const response = await fetch(
      "https://dog.ceo/api/breed/labrador/images/random/6"
    );
    const { message } = await response.json();
    dogs.value = message;
  });

  return { dogs };
}
```

By using this hook, we no longer need the wrapping `DogImagesContainer` container component to fetch the data and send this to the presentational `DogImages` component. Instead, we can use this hook directly in our presentational `DogImages` component!

```vue
<template>
  <img v-for="(dog, index) in dogs" :src="dog" :key="index" alt="Dog" />
</template>

<script setup>
  import useDogImages from "../composables/useDogImages";

  /* eslint-disable-next-line no-unused-vars */
  const { dogs } = useDogImages();
</script>
```

By using the `useDogImages()` hook, we still separated the application logic from the view. We’re simply using the returned data from the `useDogImages` hook, without modifying that data within the `DogImages` component.

<video width="100%" src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-46_evhhpd.mp4" autoplay="" controls="" playsinline="" loop="" poster="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-46_evhhpd.jpg"><source src="https://res.cloudinary.com/ddxwdqwkr/video/upload/f_auto/v1609056518/patterns.dev/jspat-46_evhhpd.mp4" type="video/mp4"></video>

With all the changes we’ve made, our app can be seen as below.

<VuePlayground src="https://codesandbox.io/embed/container-presentational-2-7sllj7"></VuePlayground>

Composables make it easy to separate logic and view in a component, just like the Container/Presentational pattern. It saves us the extra layer that was necessary to wrap the presentational component within the container component.

## Helpful Resources
[Vue Composables | Patterns.dev](./composables)