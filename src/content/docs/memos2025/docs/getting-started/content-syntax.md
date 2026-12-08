---
title: '内容语法'
slug: 'memos2025/docs/getting-started/content-syntax'
---

<!-- ---
title: Content Syntax
--- -->

Memos 主要侧重于纯文本的记录，但是同样支持一些常用的 Markdown 语法。以下列举支持的语法。
<!-- Memos primarily focuses on plain text recording, but also supports some commonly used Markdown syntax. Here is a list of supported content syntax: -->

## 基础语法
<!-- ## Basic Syntax -->

### 标题
<!-- ### Headings -->

在一个单词或段落之前放一个井号(#)来创建标题，井号的数量表示标题等级。例如使用三个井号来创建一个三级标题（### 我的标题）。
<!-- To create a heading, add number signs (#) in front of a word or phrase. The number of number signs you use should correspond to the heading level. For example, to create a heading level three (`<h3>`), use three number signs (e.g., ### My Header). -->

| 语法             | 渲染效果           |
| ------------------ | ------------------ |
| `# 标题 1`      | <h1>标题 1</h1> |
| `## 标题 2`     | <h2>标题 2</h2> |
| `### 标题 3`    | <h3>标题 3</h3> |
| `#### 标题 4`   | <h4>标题 4</h4> |
| `##### 标题 5`  | <h5>标题 5</h5> |
| `###### 标题 6` | <h6>标题 6</h6> |

### 列表
<!-- ### Lists -->

列表用于展示一系列相关联的项目。Memos 支持有序和无序列表。

<!-- Lists are used to display a list of related items. Memos supports ordered (numbered) and unordered (bulleted) lists. -->

#### 无序列表

<!-- #### Unordered -->

无序列表使用星号（`*`）、加号（`+`）和短横线（`-`）作为列表标记，这三种可以任意使用。

<!-- Unordered lists use asterisks (`*`), pluses (`+`), and hyphens (`-`) — interchangeably — as list markers. -->

```markdown
- 项目 1
- 项目 2
  - 项目 2.1
  - 项目 2.2
```

#### 有序列表

有序列表使用数字和句点作为列表标记。数字本身并不重要，你可以使用 `1.`、`2.`、`3.` 或者是 `1)`、`2)`、`3)`，或者是其它你喜欢的方式，列表都会从 `1` 开始并且依次计数。

<!-- Ordered lists use numbers followed by periods. The numbers themselves should not matter. You can use `1.` and `2.` and `3.` or `1)` and `2)` and `3)` or any other combination you like, but the list will start at 1. and count up from there regardless of what numbers you use. -->

```markdown
1. 项目 1
2. 项目 2
   1. 项目 2.1
   2. 项目 2.2
```

## 文字强调

文字强调通常用于对文本进行高亮标记。Memos 支持斜体、粗体和贯穿线。

<!-- Emphasis is used to highlight text. Memos supports italic, bold, and strikethrough. -->

| Syntax              | Rendered          |
| ------------------- | ----------------- |
| `*斜体*`          | _斜体_          |
| `**粗体**`          | **粗体**          |
| `~~贯穿线~~` | ~~贯穿线~~ |

### 链接
<!-- ### Links -->

链接语法是一对方括号（`[]`）紧跟着一对圆括号（`()`）。方括号中的内容是链接的文本，圆括号的内容是链接地址。或者你也可以使用尖括号 `<` 和 `>`来表示链接地址。
<!-- Links syntax is a pair of square brackets (`[]`) followed by a pair of parentheses (`()`). The text in the square brackets will be the link text, and the text in the parentheses will be the link address. Or you can use the `<` and `>` characters to wrap the link address. -->

```markdown
- `[Memos](https://usememos.com)`
```

[Memos](https://usememos.com)

```markdown
- `<https://usememos.com>`
```

<https://usememos.com>

### 图片
<!-- ### Images -->

图片语法跟链接语法相似，但是在链接语法前面加了一个叹号 `!`。
<!-- Images syntax is similar to links syntax, but with a `!` character in front of the link syntax. -->


```markdown
![Memos](https://www.usememos.com/full-logo-landscape.png)
```

![Memos](https://www.usememos.com/full-logo-landscape.png)

### 代码
<!-- ### Code -->

代码是技术文章中很常见的内容。Memos 支持内联代码和代码块。
<!-- Code is a common element in technical content. Memos supports inline and block code. -->

#### 内联代码
<!-- #### Inline -->

内联代码使用一对反引号（\`）包裹，例如 `const x = 1`。
<!-- Inline code is wrapped in backticks (\`). Its syntax is for example `const x = 1`. -->

#### 代码块
<!-- #### Block -->

代码块使用三个反引号（```）包裹，例如：
<!-- Block code is wrapped in triple backticks (```). Its syntax is for example: -->

````markdown
```javascript
const x = 1;
const y = 2;
const z = 3;
```
````

#### 渲染自定义 html
<!-- #### Rendering custom html -->

在一些不常见的情况下，你可能想要渲染自定义的 HTML。这时你可以使用 `__html` 作为代码块的语言来渲染自定义 html。
<!-- In rare cases, you might want to render custom HTML. To do this, use `__html` as language for block. -->

下面的例子尝试渲染一个横向的分割线。
<!-- Example shows how to render horizontal divider. -->

````markdown
```__html
<hr />
```
````

### 甘特图
<!-- ### Mermaid diagrams -->

Memos 支持显示甘特图。你可以使用 `mermaid` 作为代码块的语言来渲染甘特图。
<!-- Memos supports rendering mermaid diagrams. To do this, use `mermaid` as language for block. -->

下面的例子渲染了一个流程图。
<!-- Example shows how to render a flowchart. -->

````markdown
```mermaid
graph TD;
    A-->B;
    A-->C;
    B-->D;
    C-->D;
```
````

### 块引用
<!-- ### Blockquotes -->

块引用用于表示引用来自于其它来源的大段文本。你可以使用 `>` 来创建块引用。
<!-- Blockquotes are used to indicate the quotation of a large section of text from another source. You can use the `>` character to create a blockquote. -->

```markdown
> 引用内容
```

### LaTeX
<!-- ### LaTeX -->

Memos 支持 LaTeX 语法，你可以使用 LaTeX 语法来书写数学表达式。包含行内和块的方式。
<!-- Memos supports LaTeX syntax. You can use LaTeX syntax to write math formulas. Including inline and block. -->

#### 行内表达式
<!-- #### Inline -->

行内 LaTeX 表达式使用一对 `$` 符号包裹，例如 `$x^2 + y^2 = z^2$`。
<!-- Inline LaTeX syntax is wrapped in `$` symbols. Its syntax is for example `$x^2 + y^2 = z^2$`. -->

#### 块表达式
<!-- #### Block -->

块 LaTeX 表达式使用一对两个 `$$` 符号包裹，例如：
<!-- Block LaTeX syntax is wrapped in `$$` symbols. -->

<!-- Syntax: -->

```
$$
x^2 + y^2 = z^2
$$
```

## 扩展语法
<!-- ## Extended Syntax -->

### 表格
<!-- ### Tables -->

要添加一个表格，使用三个或更多短横线（---）来创建每一列的表头，并使用竖线（|）分割每一列。为了保证兼容性，你需要为每行的末尾都添加竖线，并确保横线和竖线之间都有空格。
<!-- To add a table, use three or more hyphens (---) to create each column’s header, and use pipes (|) to separate each column. For compatibility, you should also add a pipe on either end of the row, and make sure to add a space between the pipe and the hyphens. -->

```markdown
| 语法    | 描述 |
| --------- | ----------- |
| 表头    | 标题       |
| 段落 | 文本        |
```
| 语法    | 描述 |
| --------- | ----------- |
| 表头    | 标题       |
| 段落 | 文本        |


### 任务列表
<!-- ### Task Lists -->

任务列表（也叫作清单和待办事项列表）允许你创建带有复选框的项目列表。在支持任务列表的 Markdown 应用中，复选框会在内容前面显示。要创建一个任务列表，在任务项前面添加一个横线和一对包裹空格的方括号（`-[ ]`）。要勾选复选框，在方括号中间插入一个 `x`。
<!-- Task lists (also referred to as checklists and todo lists) allow you to create a list of items with checkboxes. In Markdown applications that support task lists, checkboxes will be displayed next to the content. To create a task list, add dashes (`-`) and brackets with a space (`[ ]`) in front of task list items. To select a checkbox, add an x in between the brackets (`[x]`). -->

```markdown
- [x] 项目 1
- [ ] 项目 2
  - [ ] 项目 2.1
  - [x] 项目 2.2
```

### 高亮
<!-- ### Highlight -->

语法:

`==高亮文本==`

### 下标
<!-- ### Subscript -->

这并不常见，但是一些 Markdown 处理器允许你使用下标将一个或多个字符定位在略低于正常行的位置。要创建下标，在字符前后使用一个波浪线 `~`，例如：`H~2~O`。
<!-- This isn’t common, but some Markdown processors allow you to use subscript to position one or more characters slightly below the normal line of type. To create a subscript, use one tilde symbol (~) before and after the characters. e.g. `H~2~O` -->

### 上标
<!-- ### Superscript -->

同样不常见，和下标不同的是，上标将字符定位在略高于正常行的位置。语法是使用 `^` 包裹对应的字符，例如：`2^10^`。
<!-- This isn’t common, but some Markdown processors allow you to use superscript to position one or more characters slightly above the normal line of type. To create a superscript, use one caret symbol (^) before and after the characters. e.g. `2^10^` -->

### 防剧透
<!-- ### Spoiler -->

防剧透块允许你隐藏一些内容，点击后才可见。
<!-- Spolier allows you to hide some content. -->

<!-- Syntax: -->

`||隐藏的文本||`

### 自动 URL 链接
<!-- ### Automatic URL Linking -->

自动 URL 链接会自动将一个 URL 转换为链接样式，这意味着当你输入 `https://www.usememos.com`，这将会自动转换为链接。
<!-- Automatic URL linking will automatically turn a URL into a link. That means if you type https://www.usememos.com, it will automatically be turned into a link. -->

### 嵌入内容
<!-- ### Embedded Content -->

Memos 支持将记录的内容嵌入另一个记录中。你可以使用下面的语法嵌入一条记录：
<!-- Memos supports embedding content from other memo. You can embed a memo by using the following syntax: -->

```markdown
<!-- ![[memos/memoid]] -->
```

随后你指定的记录将会嵌入你当前的记录中。

<!-- Then the memo will be embedded in your current memo. -->
