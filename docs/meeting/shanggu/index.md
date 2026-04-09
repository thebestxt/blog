# 沈阳 江苏上古 思美 外派电网

> HR sb

+ [Vue3 Vue2 区别](/frontend/basevue/vue2diff)

+ [Vue3 Vue2 兼容性问题](/meeting/chukou/#ref-用什么提供的代理对象-vue-2-是怎么处理的-二者在兼容性上有什么区别。)

+ nextTick 的回调什么时候执行

在当前 DOM 循环更新完成后、浏览器执行下一次渲染（Paint）之前。

+ 箭头函数和 Function 的区别

    |特性|普通函数 (function)|箭头函数 (=>)|
    |:--:|:--:|:--:|
    |this 指向|动态（取决于调用方式）|静态（取决于定义环境）|
    |new 调用|支持|不支持（会报错）|
    |arguments|原生支持|不支持（需用 ...args）|
    |prototype|有|无|
    |显式改变 this|"支持 (call, apply, bind)"|不支持（会被忽略）|

+ 深浅拷贝

+ `Promise.all` 中有一个失败了会怎么样

直接 reject，进入 .then。~~答错了，以为是都能执行完。都能执行完是 `allSettled`~~。