# 简单分区

## 生命周期钩子


:::code-group
```vue [Q]
<script setup lang="ts">
import { onMounted, inject } from "vue"

const timer = inject('timer')
const count = inject('count')


onMounted(() => {
  // 切换子组件时, 定时器将不正常工作, 让我们来修复它 . 
  timer.value = window.setInterval(() => {
    count.value++
  }, 1000)
})

</script>

<template>
  <div>
    <p>
      Child Component: {{ count }}
    </p>
  </div>
</template>
```

```vue [A]
// Child.vue script
onBeforeUnmount(() => {
  window.clearInterval(timer.value);
});
```

:::

## 下一次 DOM 更新

:::code-group
```vue [Q]
<script setup>
import { ref } from "vue"

const count = ref(0)
const counter = ref(null)

function increment() {
  count.value++

  /**
   * DOM is not yet updated, how can we make sure that the DOM gets updated
   * Make the output be true
  */
  console.log(+counter.value.textContent === 1)
}
</script>

<template>
  <button ref="counter" @click="increment">
    {{ count }}
  </button>
</template>
```

```vue [A]
<script setup>
import { ref } from "vue" // [!code --]
import { ref, nextTick } from "vue" // [!code ++]

const count = ref(0)
const counter = ref(null)

function increment() {
  count.value++

  /**
   * DOM is not yet updated, how can we make sure that the DOM gets updated
   * Make the output be true
  */
  nextTick(() => {// [!code ++]
    console.log(+counter.value.textContent === 1)
  })// [!code ++]
}
</script>

<template>
  <button ref="counter" @click="increment">
    {{ count }}
  </button>
</template>

```
:::

## DOM传送门

:::code-group
```vue [Q]
<script setup>

const msg = "Hello World"

</script>

<template>
  <!-- 将以下元素渲染成`body`的子元素 -->
  <span>{{ msg }}</span>
</template>
```

```vue [A]
<script setup>
import { Teleport } from 'vue'; // [!code ++]
const msg = "Hello World"

</script>

<template>
  <!-- 将以下元素渲染成`body`的子元素 -->
    <Teleport to="body"> <!-- [!code ++] -->
        <span>{{ msg }}</span>
    </Teleport>  <!-- [!code ++] -->
</template>
```
:::

## 动态 CSS

:::code-group
```vue [Q]
<script setup>
import { ref } from "vue"
const theme = ref("red")

const colors = ["blue", "yellow", "red", "green"]

setInterval(() => {
  theme.value = colors[Math.floor(Math.random() * 4)]
}, 1000)

</script>

<template>
  <p>hello</p>
</template>

<style scoped>
/* Modify the code to bind the dynamic color */
p {
  color: red
}
</style>
```

```vue [A]
<script setup>
import { ref } from "vue"
const theme = ref("red")

const colors = ["blue", "yellow", "red", "green"]

setInterval(() => {
  theme.value = colors[Math.floor(Math.random() * 4)]
}, 1000)

</script>

<template>
  <p>hello</p>
</template>

<style scoped>
/* Modify the code to bind the dynamic color */
p {
  color: red; /* [!code --] */
  color: v-bind(theme); /* [!code ++] */
}
</style>

```
:::

## ref 全家桶

:::code-group
```vue [Q]
<script setup lang="ts">
import { ref, Ref, reactive } from "vue"

const initial = ref(10)
const count = ref(0)

// Challenge 1: Update ref
function update(value) {
  // impl...
}

/**
 * Challenge 2: Check if the `count` is a ref object.
 * Make the output be 1
*/
console.log(
  // impl ? 1 : 0
)

/**
 * Challenge 3: Unwrap ref
 * Make the output be true
*/
function initialCount(value: number | Ref<number>) {
  // Make the output be true
  console.log(value === 10)
}

initialCount(initial)

/**
 * Challenge 4:
 * create a ref for a property on a source reactive object.
 * The created ref is synced with its source property:
 * mutating the source property will update the ref, and vice-versa.
 * Make the output be true
*/
const state = reactive({
  foo: 1,
  bar: 2,
})
const fooRef = ref() // change the impl...

// mutating the ref updates the original
fooRef.value++
console.log(state.foo === 2)

// mutating the original also updates the ref
state.foo++
console.log(fooRef.value === 3)

</script>

<template>
  <div>
    <p>
      <span @click="update(count-1)">-</span>
      {{ count }}
      <span @click="update(count+1)">+</span>
    </p>
  </div>
</template>

```

```vue [A]
<script setup lang="ts">
import { ref, Ref, reactive } from "vue" // [!code --]
import { ref, Ref, reactive, isRef, unref, toRef } from 'vue'; // [!code ++]

const initial = ref(10)
const count = ref(0)

// Challenge 1: Update ref
function update(value) {
  // impl...  [!code --]
  count.value = value; // [!code ++]
}

/**
 * Challenge 2: Check if the `count` is a ref object.
 * Make the output be 1
*/
console.log(
  // impl ? 1 : 0
  isRef(count) ? 1 : 0 // [!code ++]
)

/**
 * Challenge 3: Unwrap ref
 * Make the output be true
*/
function initialCount(value: number | Ref<number>) {
  // Make the output be true
  console.log(value === 10) // [!code --]
  console.log(unref(value) === 10); // [!code ++]
}

initialCount(initial)

/**
 * Challenge 4:
 * create a ref for a property on a source reactive object.
 * The created ref is synced with its source property:
 * mutating the source property will update the ref, and vice-versa.
 * Make the output be true
*/
const state = reactive({
  foo: 1,
  bar: 2,
})
const fooRef = ref() // change the impl... [!code --]
const fooRef = toRef(state, 'foo');  // [!code ++]

// mutating the ref updates the original
fooRef.value++
console.log(state.foo === 2)

// mutating the original also updates the ref
state.foo++
console.log(fooRef.value === 3)

</script>

<template>
  <div>
    <p>
      <span @click="update(count-1)">-</span>
      {{ count }}
      <span @click="update(count+1)">+</span>
    </p>
  </div>
</template>

```
:::

## 阻止事件冒泡

:::code-group
```vue [Q]
<script setup lang="ts">

const click1 = () => {
  console.log('click1')
}

const click2 = () => {
  console.log('click2')
}

</script>

<template>
  <div @click="click1()">
   <div @click="click2()">
     click me
   </div>
  </div>
</template>
```

```vue [A]
<script setup lang="ts">

const click1 = () => {
  console.log('click1')
}

const click2 = () => {
  console.log('click2')
}

</script>

<template>
  <div @click="click1()">
   <div @click="click2()"> <!-- [!code --] -->
   <div @click.stop="click2()"> <!-- [!code ++] -->
     click me
   </div>
  </div>
</template>
```
:::

## 响应性丟失

:::code-group
```vue [Q]
<script setup lang="ts">
import { reactive } from "vue"

function useCount() {
  const state = reactive({
    count: 0,
  })

  function update(value: number) {
    state.count = value
  }

  return {
    state,
    update,
  }
}

// 确保解构不丢失响应性
const { state: { count }, update } = useCount()

</script>

<template>
  <div>
    <p>
      <span @click="update(count-1)">-</span>
      {{ count }}
      <span @click="update(count+1)">+</span>
    </p>
  </div>
</template>


```
```vue [A]
<script setup lang="ts">
import { reactive } from "vue"

function useCount() {
  const state = reactive({
    count: 0,
  })

  function update(value: number) {
    state.count = value
  }

  return {
    state,  // [!code --]
    state: { count }, // [!code ++]
    update,
  }
}

// 确保解构不丢失响应性
const { state: { count }, update } = useCount()

</script>

<template>
  <div>
    <p>
      <span @click="update(count-1)">-</span>
      {{ count }}
      <span @click="update(count+1)">+</span>
    </p>
  </div>
</template>


```
:::

## 自定义修饰符

请创建一个自定义的修饰符 capitalize，它会自动将 v-model 绑定输入的字符串值首字母转为大写：

:::code-group
```vue [Q]
<script setup>
</script>

<template>
  <input type="text" v-model.capitalize="" />
</template>
```
```vue [A]
<script setup>
import { ref, vModelText } from 'vue'  // [!code ++]
const value = ref("") // [!code ++]
vModelText.beforeUpdate = (el, { value, modifiers }) => { // [!code ++]
  if (value && modifiers.capitalize) { // [!code ++]
    const first = value[0].toLocaleUpperCase(); // [!code ++]
    if (first !== value[0]) { // [!code ++]
      el.value = first + value.slice(1); // [!code ++]
      el.setSelectionRange(1, 1); // [!code ++]
    } // [!code ++]
  } // [!code ++]
} // [!code ++]
</script>

<template>
  <input type="text" v-model.capitalize="" />  <!-- [!code --] -->
  <input type="text" v-model.capitalize="value" /> <!-- [!code ++] -->
</template>

```
:::


## Prop 验证

请验证Button组件的Prop类型 ，使它只接收: primary | ghost | dashed | link | text | default ，且默认值为default。

:::code-group
```vue [Q]
<script setup>
defineProps({
  type: {},
})
</script>

<template>
  <button>Button</button>
</template>
```
```vue [A]
<script setup lang="ts">
defineProps({
  type: {}, // [!code --]
  type: { // [!code ++]
    type: String, // [!code ++]
    validator(value: string, props) { // [!code ++]
      return ['primary', 'ghost', 'dashed', 'link', 'text', 'default'].includes(value) // [!code ++]
    }, // [!code ++]
    default: 'default' // [!code ++]
  },
})
</script>

<template>
  <button>Button</button>
</template>
```
:::

## 可写的计算属性

:::code-group

```vue [Q]
<script setup lang="ts">
import { ref, computed } from "vue"

const count = ref(1)
const plusOne = computed(() => count.value + 1)

/**
 * 确保 `plusOne` 可以被写入。
 * 最终我们得到的结果应该是 `plusOne` 等于 3 和 `count` 等于 2。
*/

plusOne.value++

</script>

<template>
  <div>
    <p>{{ count }}</p>
    <p>{{ plusOne }}</p>
  </div>
</template>

```

```vue [A]
<script setup lang="ts">
import { ref, computed } from 'vue';

const count = ref(1);
const plusOne = computed(() => count.value + 1) // [!code --]
const plusOne = computed({  // [!code ++]
  get: () => count.value + 1,  // [!code ++]
  set: (nv) => {  // [!code ++]
    count.value = nv - 1;  // [!code ++]
  },  // [!code ++]
});  // [!code ++]

/**
 * Make the `plusOne` writable.
 * So that we can get the result `plusOne` to be 3, and `count` to be 2.
 */

plusOne.value++;
</script>

<template>
  <div>
    <p>{{ count }}</p>
    <p>{{ plusOne }}</p>
  </div>
</template>

```

:::


## watch 全家桶

:::code-group

```vue [Q]
<script setup lang="ts">
import { ref, watch } from "vue"

const count = ref(0)

/**
 * 挑战 1: Watch 一次
 * 确保副作用函数只执行一次
*/
watch(count, () => {
  console.log("Only triggered once")
})

count.value = 1
setTimeout(() => count.value = 2)

/**
 * 挑战 2: Watch 对象
 * 确保副作用函数被正确触发
*/
const state = ref({
  count: 0,
})

watch(state, () => {
  console.log("The state.count updated")
})

state.value.count = 2

/**
 * 挑战 3: 副作用函数刷新时机
 * 确保正确访问到更新后的`eleRef`值
*/

const eleRef = ref()
const age = ref(2)
watch(age, () => {
  console.log(eleRef.value)
})
age.value = 18

</script>

<template>
  <div>
    <p>
      {{ count }}
    </p>
    <p ref="eleRef">
      {{ age }}
    </p>
  </div>
</template>
```

```vue [A]
<script setup lang="ts">
import { ref, watch } from "vue"

const count = ref(0)

/**
 * 挑战 1: Watch 一次
 * 确保副作用函数只执行一次
*/
watch(count, () => {
  console.log("Only triggered once")
})

count.value = 1
setTimeout(() => count.value = 2)

/**
 * 挑战 2: Watch 对象
 * 确保副作用函数被正确触发
*/
const state = ref({
  count: 0,
})

watch(state, () => {
  console.log("The state.count updated")
})

state.value.count = 2

/**
 * 挑战 3: 副作用函数刷新时机
 * 确保正确访问到更新后的`eleRef`值
*/

const eleRef = ref()
const age = ref(2)
watch(age, () => {
  console.log(eleRef.value)
})
age.value = 18

</script>

<template>
  <div>
    <p>
      {{ count }}
    </p>
    <p ref="eleRef">
      {{ age }}
    </p>
  </div>
</template>
```

:::



:::code-group

```vue [Q]
```

```vue [A]
```

:::
