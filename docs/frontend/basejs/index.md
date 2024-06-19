# JavaScript 基础

JavaScript 称为**脚本**，按加载顺序依次执行。

### JavaScript 加载方式

1. 页面内部 `<script>` 标签

```html
<script>
    alert('Hello')
</script>
```

2. 使用 script 标签引入外部文件

JavaScript 文件使用 `.js` 后缀。

:::code-group
```javascript[index.js]
alert('Hello')
```

```html[index.html]
<script src="./index.js"></script>
```
:::
