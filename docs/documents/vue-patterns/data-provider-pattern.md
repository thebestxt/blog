<script setup>
    import VuePlayground from './VuePlayground.vue'
</script>

# 数据提供者模式

在之前的 [文章](./renderless-components.md) 中，我们学习了无渲染组件是如何帮助分离逻辑和表现的。这在我们创建在不同 UI 中复用的程序逻辑时十分有用。

无渲染组件同样允许我们使用另一种有用的模式，叫做 **数据提供者模式**。

## 数据提供者模式

数据提供者模式是一种设计模式，它为 Vue 中的无渲染模式提供了补充，它专注于为组件提供数据和状态管理，而不关心数据如何渲染或是展示。

在数据提供者模式中，一个数据提供者组件为它的子组件封装了数据的获取、管理、暴露的逻辑。子组件可以在它们自己的渲染或具体行为中使用这份数据。

![alt text](image-9.png)

这种模式促进了关注点分离，因为数据提供者组件负责数据相关的任务，子组件则专注于表现和交互。

我们用一个例子来简述数据提供者模式。一起思考一个简单的程序，它先显示一个笑话的铺垫，然后显示这则笑话的笑点。要随机显示不同的笑话，我们可以使用免费的公共 API [https://official-joke-api.appspot.com/random_joke](https://official-joke-api.appspot.com/random_joke)，它以 JSON 格式返回一个随机笑话。

::: info 译注
他们的笑话有一个 setup 和一个 punchline，可以简单理解为类似歇后语。前半句让人摸不着头脑，后半句让人恍然大悟会心一笑。
:::

```json
# https://official-joke-api.appspot.com/random_joke

{
  "type": "general",
  "setup": "How good are you at Power Point?",
  "punchline": "I Excel at it.",
  "id": 129
}
```

我们先创建一个数据提供者组件，叫作 `DataProvider`，它负责从接口中获取笑话数据。在组件的 `<script>` 部分，我们要从 Vue 的库中导入 `ref()` 和 `reactive()`，将接口地址赋值给一个常量，然后设置 `data` 和 `loading` 两个响应式变量来接收接口获取到的数据和正在请求的加载状态。

```vue
<script setup>
  import { ref, reactive } from "vue";

  const API_ENDPOINT_URL = "https://official-joke-api.appspot.com/random_joke";

  const data = reactive({
    setup: null,
    punchline: null,
  });
  const loading = ref(false);
</script>
```

我们随后创建一个异步函数 `fetchJoke()`，负责从接口中获取笑话数据。

+ 设置响应式变量 `loading` 为 `true`，表示笑话已经在获取了。

+ 使用浏览器原生方法 `fetch()` 向接口发送一个 GET 请求。

+ 使用 `response.json()` 方法，将接口请求的结果转换为 JSON 格式。

+ 从请求结果中获取笑话的铺垫和笑点，并赋值给 `data` 中的响应式状态。

+ 最后，将 `loading` 设置回 `false`，表示笑话获取完毕。

经过这番修改，我们的 `fetchJock()` 函数应该看上去像下面这样：

```vue
<script setup>
  import { ref, reactive } from "vue";

  const API_ENDPOINT_URL = "https://official-joke-api.appspot.com/random_joke";

  const data = reactive({
    setup: null,
    punchline: null,
  });
  const loading = ref(false);

  const fetchJoke = async () => {
    loading.value = true;

    const response = await fetch(API_ENDPOINT_URL);
    const responseData = await response.json();

    data.setup = responseData.setup;
    data.punchline = responseData.punchline;
    loading.value = false;
  };

  fetchJoke();
</script>
```

Notice we trigger the `fetchJoke()` function at the end of the `<script>` section? This ensures that the joke is fetched immediately when the `DataProvider` component is rendered.

The last thing left for us to do is to make the `data` and `loading` properties available in the consumer of the `DataProvider` component. To do this, we can pass these properties to a `<slot>` element we’ll place in the `<template>` section.

```vue
<template>
  <slot :checkbox="checkbox" :toggleCheckbox="toggleCheckbox"></slot>
</template>

<script setup>
  import { ref, reactive } from "vue";

  const API_ENDPOINT_URL = "https://official-joke-api.appspot.com/random_joke";

  const data = reactive({
    setup: null,
    punchline: null,
  });
  const loading = ref(false);

  const fetchJoke = async () => {
    loading.value = true;

    const response = await fetch(API_ENDPOINT_URL);
    const responseData = await response.json();

    data.setup = responseData.setup;
    data.punchline = responseData.punchline;
    loading.value = false;
  };

  fetchJoke();
</script>
```

With our renderless data provider component complete, we can now utilize it in our application. In the parent app component, we’ll import the `DataProvider` component and place it in the template.

```vue
<template>
  <DataProvider v-slot="{ data, loading }">
    <!-- ... -->
  </DataProvider>
</template>

<script setup>
  import DataProvider from "./components/DataProvider.vue";
</script>
```

By simply rendering the `<DataProvider>` component, we make a request to the endpoint to fetch a joke and can access the `data` and `loading` values of the request with the help of the `v-slot` directive.

Within the `<DataProvider>` component declaration, we can create the UI that would show a loading message if the request is in the loading state or display the joke setup and punchline when the data is available.

```vue
<template>
  <DataProvider v-slot="{ data, loading }">
    <div class="joke-section">
      <p v-if="loading">Joke is loading...</p>
      <p v-if="!loading">{{ data.setup }}</p>
      <p v-if="!loading">{{ data.punchline }}</p>
    </div>
  </DataProvider>
</template>

<script setup>
  import DataProvider from "./components/DataProvider.vue";
</script>
```

When saving our changes, we’ll be presented with a brief loading message followed by a random joke.

![](data-provider-example.gif)

If we need to render another instance of a joke setup and punchline, perhaps even with a different template, we can simply reuse the `<DataProvider>` component and create the new child elements we’d like to show.

```vue
<template>
  <DataProvider v-slot="{ data, loading }">
    <div class="joke-section">
      <p v-if="loading">Joke is loading...</p>
      <p v-if="!loading">{{ data.setup }}</p>
      <p v-if="!loading">{{ data.punchline }}</p>
    </div>
  </DataProvider>

  <DataProvider v-slot="{ data, loading }">
    <p v-if="loading">Hold on one sec...</p>
    <div v-else class="joke-section">
      <details>
        <summary>{{ data.setup }}</summary>
        <p>{{ data.punchline }}</p>
      </details>
    </div>
  </DataProvider>
</template>

<script setup>
  import DataProvider from "./components/DataProvider.vue";
</script>

```

In our newly rendered UI, we’re now placing the punchline of the joke within a disclosure element with the help of the HTML `<details>` and `<summary>` elements.

![](data-provider-example-2.webp)

With the data provider pattern, we’re able to manage and provide data to different elements/components in a decoupled and reusable manner. By abstracting the API fetch logic into a renderless component, we can reuse the request of API data in various contexts without duplicating code.


<VuePlayground src="https://codesandbox.io/embed/data-provider-1-5s36xn"></VuePlayground>

## Could we instead use Composables?

Yes! Instead of using the data provider pattern, we could just leverage composables to extract the fetching logic into a reusable function.

```javascript
import { ref, reactive } from "vue";

const API_ENDPOINT_URL = "https://official-joke-api.appspot.com/random_joke";

export function useGetJoke() {
  const data = reactive({
    setup: null,
    punchline: null,
  });
  const loading = ref(false);

  const fetchJoke = async () => {
    loading.value = true;

    const response = await fetch(API_ENDPOINT_URL);
    const responseData = await response.json();

    data.setup = responseData.setup;
    data.punchline = responseData.punchline;
    loading.value = false;
  };

  fetchJoke();

  return { data, loading };
}
```

In our component instances, we can then import and use the composable function to get the `data` and `loading` status of a certain request.

```vue
<template>
  <div class="joke-section">
    <p v-if="loading">Joke is loading...</p>
    <p v-if="!loading">{{ data.setup }}</p>
    <p v-if="!loading">{{ data.punchline }}</p>
  </div>
</template>

<script setup>
  import { useGetJoke } from "./composables/useGetJoke";

  const { data, loading } = useGetJoke();
</script>
```

Our application will now behave just as it did before with our data provider example.

<VuePlayground src="https://codesandbox.io/embed/data-provider-2-s3r847"></VuePlayground>

The data provider pattern helps separate the logic of a component from its presentation by having the parent component take care of rendering the appropriate UI based on the exposed data and behavior of the renderless component. However, with the ability to create reusable composable functions in Vue 3, composables can just as well be used for the majority of cases where the data provider pattern could be used.

When considering between employing the data provider pattern or instead using composable functions, we recommend using composable functions whenever possible since it avoids the need to render a component instance every time data fetching needs to be done (which can cause a [performance overhead](https://vuejs.org/guide/reusability/composables.html#vs-renderless-components)).

Additionally, if you’re using a state management tool like [Pinia](https://pinia.vuejs.org/) to manage how data is provided to components, you would most likely have your API requests be made in the [actions()](https://pinia.vuejs.org/core-concepts/actions.html#actions) of your store. With this state management pattern already in place, the need to use the data provider component pattern becomes less important.

## Helpful Resources
[Renderless Components | Vue Documentation](https://vuejs.org/guide/components/slots.html#scoped-slots)