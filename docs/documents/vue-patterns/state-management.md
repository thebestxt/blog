<script setup>
    import VuePlayground from './VuePlayground.vue'
</script>

# 状态管理

**Vue 组件是构建 Vue 应用的基本区块**，它允许我们在内部编写标记语言（HTML）、逻辑（JS）和样式（CSS）。

下面是一个单文件组件的示例，用于从状态中展示一系列的数字。

```vue
<template>
  <div>
    <h2>The numbers are {{ numbers }}!</h2>
  </div>
</template>

<script setup>
  import { ref } from "vue";

  const numbers = ref([1, 2, 3]);
</script>
```

`ref()` 函数让组件对响应式做好准备。如果模板中使用的响应式属性的值发生改变，组件的视图将重新渲染。

在上面的例子中，`numbers` 是一个组件中使用的响应式的值。如果 `numbers` 是另一个组件中的值，在这里要被使用呢？例如，我们需要一个专门负责显示 `numbers` 的组件（就像上面这个），另一个组件负责操作 `numbers` 的值。

如果我们想要在多个组件中共享 `numbers`，此时 `numbers` 就不应该仅仅作为组件级状态了，应该是应用级的状态。这就是我们要讨论的话题，**状态管理** —— 应用级的状态管理。

在讨论如何管理应用的状态之前，我们先了解一下父组件和子组件之间是如何通过 props 来共享数据的。

## Props

假设我们有一个应用，一开始它只有一个父组件和一个子组件。Vue 给予了我们从父组件向子组件传递数据的能力。

![alt text](image-15.png)

Props 用起来相当简单。我们要做的就是在子组件的 prop 上绑定对应的值即可。这有一个使用 `[v-bind](https://cn.vuejs.org/api/built-in-directives.html#v-bind)` 指令，通过 props 传递一个数组的例子： 

:::code-group

```vue [ParentComponent]
<template>
  <div>
    <ChildComponent :numbers="numbers" />
  </div>
</template>

<script setup>
  import { ref } from "vue";
  import ChildComponent from "./ChildComponent";

  const numbers = ref([1, 2, 3]);
</script>
```

```vue [ChildComponent]
<template>
  <div>
    <h2>{{ numbers }}</h2>
  </div>
</template>

<script setup>
  const { buttonText } = defineProps(["numbers"]);
</script>
```
:::

`ParentComponent` 把数组 `numbers` 当做 props 传递给了 `ChildComponent`。`ChildComponent` 把 `numbers` 绑定到它的模板上。

<VuePlayground src="https://codesandbox.io/embed/state-management-1-wsgmql"></VuePlayground>

## 组件事件

如果我们需要反向传值该怎么办呢？例如我们需要在上面例子中的子组件中加入一个新的数字。

We can’t use `props` since `props` can only be used to pass data in a uni-directional format (from parent down to child down to grandchild…). To facilitate having the child component notify the parent about something, we can use custom events.

![alt text](image-16.png)

Custom events in Vue are dispatched as native [CustomEvents](https://developer.mozilla.org/en-US/docs/Web/Events/Creating_and_triggering_events#adding_custom_data_%E2%80%93_customevent) and are used for communication between components.

Here’s an example of using custom events to have a `ChildComponent` be able to facilitate a change to a `ParentComponent’s` `numbers` data property:

:::code-group
```vue [ChildComponent]
<template>
  <div>
    <h2>{{ numbers }}</h2>
    <input v-model="number" type="number" />
    <button @click="$emit('number-added', Number(number))">
      Add new number
    </button>
  </div>
</template>

<script setup>
  const { numbers } = defineProps(["numbers"]);
</script>
```

```vue [ParentComponent]
<template>
  <div>
    <ChildComponent :numbers="numbers" @number-added="(n) => numbers.push(n)" />
  </div>
</template>

<script setup>
  import { ref } from "vue";
  import ChildComponent from "./ChildComponent";

  const numbers = ref([1, 2, 3]);
</script>
```
:::

The `ChildComponent` has an input that captures a `number` value and a button that emits a `number-added` custom event with the captured `number` value.

On the `ParentComponent`, a custom event listener denoted by `@number-added`, is specified where the child component is being rendered. When this event is emitted in the child, it pushes the `number` value from the event to `ParentComponent’s` `numbers` array.

<VuePlayground src="https://codesandbox.io/embed/state-management-2-m52vxf"></VuePlayground>

## Simple State Management

We can use props to pass data downwards and custom events to send messages upwards. How would we be able to either pass data or facilitate communication between two different sibling components?

![alt text](image-17.png)

We can’t use custom events the way we have above because those events are emitted within the interface of a particular component, and as a result the custom event listener needs to be declared on where the component is being rendered. In two isolated components, one component isn’t being rendered within the other.

A simple way to manage application-level state is to create a store pattern that involves sharing a data store between components. The store can manage the state of our application as well as the methods that are responsible for changing the state.

For example, we can have a simple store like the following:

```javascript
import { reactive } from "vue";

export const store = reactive({
  numbers: [1, 2, 3],
  addNumber(newNumber) {
    this.numbers.push(newNumber);
  },
});
```

The store contains a `numbers` array and an `addNumber` method that accepts a payload and directly updates the store’s `numbers` value.

Notice the use of a `reactive()` function to define the state object? With Vue 3.x, we’re able to import and use the `reactive()` function to declare reactive state from a JavaScript object. When this reactive state gets changed with the `addNumber()` method, any component that uses this reactive state will automatically update!

We can have one component that’s responsible for displaying the `numbers` array from the store that we’ll call `NumberDisplay`:

:::code-group

```vue [NumberDisplay]
<template>
  <div>
    <h2>{{ store.numbers }}</h2>
  </div>
</template>

<script setup>
  import { store } from "../store.js";
</script>
```
:::

We can now have another component, called `NumberSubmit`, that will allow the user to add a new number to our data array:

:::code-group
```vue [NumberSubmit]
<template>
  <div>
    <input v-model="numberInput" type="number" />
    <button @click="store.addNumber(numberInput)">Add new number</button>
  </div>
</template>

<script setup>
  import { ref } from "vue";
  import { store } from "../store.js";

  const numberInput = ref(0);
</script>
```
:::

The `NumberSubmit` component has an `addNumber()` method that calls the `store.addNumber()` mutation and passes the expected payload.

The store method receives the payload and directly mutates the `store.numbers` array. Thanks to Vue’s reactivity, whenever the `numbers` array in store state gets changed, the relevant DOM that depends on this value (`<template>` of NumberDisplay) automatically updates.

<VuePlayground src="https://codesandbox.io/embed/state-management-3-78vzcy"></VuePlayground>

When we say components interact with one another here, we’re using the term ‘interact’ loosely. The components aren’t going to do anything to each other but instead invoke changes to one another through the store.

![alt text](image-18.png)

If we take a closer look at all the pieces that directly interact with the store, we can establish a pattern:

+ The method in `NumberSubmit` has the responsibility to directly act on the store method, so we can label it as a `store action`.

+ The store method has a certain responsibility as well - to directly mutate the store state. So we’ll say it’s a `store mutation`.

+ `NumberDisplay` doesn’t really care about what type of methods exist in the store or in `NumberSubmit`, and is only concerned with getting information from the store. So we’ll say `NumberDisplay` is a `store getter` of sorts.

An `action` commits to a `mutation`. The mutation mutates state which then affects the view/components. View/components retrieve store data with `getters`. We’re starting to get closer to a more structured manner to handling application-level state.

## Pinia

[Pinia](https://pinia.vuejs.org/) is a state management pattern and library for Vue.js that provides a more structured and scalable way to handle application-level state.

Pinia is an alternative to other state management solutions like [Vuex](https://vuex.vuejs.org/) and is now the official state management library for Vue. It provides a simple and efficient way to create and manage stores, which encapsulate state, actions, and getters.

In Pinia, we can define a store using the `defineStore()` function. Pinia allows us to define a store with a syntax that mimics the Options API or Composition API. Here we’re using the Composition API syntax to define a `useNumbersStore()` function to create a `numbers` store.

```javascript
import { ref } from "vue";
import { defineStore } from "pinia";

export const useNumbersStore = defineStore("numbers", () => {
  const numbers = ref([1, 2, 3]);

  function addNumber(newNumber) {
    this.numbers.push(newNumber);
  }

  return { numbers, addNumber };
});
```

In the above example, we define a store called `numbers` with an initial state containing a `numbers` property. We also define one action, `addNumber()`, that modifies the `numbers` state.

We can then create a Pinia instance and install it in our Vue app.

```javascript
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import "./styles.css";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.mount("#app");
```

At this moment, we’ll be able to use our newly created store in our components. In the `NumberDisplay` component, we’ll import the `useNumbersStore()` function from the store file and invoke it to get access to the store instance. We can then reference the store `numbers` value in the component template.

```vue
<template>
  <div>
    <h2>{{ store.numbers }}</h2>
  </div>
</template>

<script setup>
  import { useNumbersStore } from "../store";

  const store = useNumbersStore();
</script>
```

In the `NumberSubmit` component, we can do the same as the above to access the store `addNumber()` method that will be used to update the store `numbers` property.

```vue
<template>
  <div>
    <input v-model="numberInput" type="number" />
    <button @click="store.addNumber(numberInput)">Add new number</button>
  </div>
</template>

<script setup>
  import { ref } from "vue";
  import { useNumbersStore } from "../store";

  const store = useNumbersStore();
  const numberInput = ref(0);
</script>
```

With these changes, our app will behave just as it did before.

<VuePlayground src="https://codesandbox.io/embed/state-management-4-3tr5qr"></VuePlayground>

For such a simple implementation like this, a Pinia store may not really be necessary and behaves very similarly to just using a store created with the `reactive()` function. With that said, Pinia offers additional capabilities for more complex use-cases such as the ability to [extend Pinia features with plugins](https://pinia.vuejs.org/core-concepts/plugins.html), have devtools support, and have more appropriate [TypeScript support](https://pinia.vuejs.org/core-concepts/state.html#typescript) and [server-side rendering support](https://pinia.vuejs.org/ssr/nuxt.html).

![alt text](image-19.png)

## What’s the correct way?

Each method for managing application-level state comes with its advantages and disadvantages.

### Simple Store

+ **Pro**: Relatively easy to establish.

++ **Con**: State and possible state changes aren’t explicitly defined.

### Pinia
+ **Pro**: Devtools support, plugins + typescript + server-side rendering support
+ **Con**: Additional boilerplate.

At the end of the day, it’s up to us to understand what’s needed in our application and what the best approach may be.

## Helpful resources

+ [Props | Vue Documentation](https://vuejs.org/guide/components/props.html#props)
+ [Component Events | Vue Documentation](https://vuejs.org/guide/components/events.html#component-events)
+ [Simple State Management with Reactivity API | Vue Documentation](https://vuejs.org/guide/scaling-up/state-management.html#simple-state-management-with-reactivity-api)
+ [Core concepts | Pinia](https://pinia.vuejs.org/core-concepts/)