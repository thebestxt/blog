---
title: Markdown 写作
description: 使用 Markdown 来编写包含富文本的笔记，例如待办列表、代码块，以及嵌入结构。
---

<!-- # Writing Markdown -->
# Markdown 写作

<!-- > Write rich memos with Markdown, checklists, code blocks, and embedded structure. -->
> 使用 Markdown 来编写包含富文本的笔记，例如待办列表、代码块，以及嵌入结构。

<!-- Memos stores memo content as plain text and renders it with Markdown. That keeps content portable while still supporting rich formatting such as checklists, tables, code blocks, and links. -->

Memos 使用纯文本的方式存储笔记内容，依照 Markdown 渲染。这既能保持内容的轻量性，又能支持丰富的格式，如待办清单、代码块、超链接等。

<!-- ## Core syntax -->
## 核心语法

````markdown
# 一级标题
## 二级标题

**粗体**
_斜体_
~~贯穿线~~

- [ ] 未完成的待办
- [x] 已完成的待办

```go
fmt.Println("代码块")
```
````

<!-- ## Common patterns -->
## 常见模式

<!-- - headings for longer notes -->
- 长笔记的标题
<!-- - task lists for planning -->
- 计划的任务列表
<!-- - fenced code blocks for snippets -->
- 代码块
<!-- - blockquotes for references -->
- 引用
<!-- - tables when structure matters -->
- 规划事情时的表格
<!-- - tags like `#project-x` inline in the memo body -->
- 笔记内容中的行内标签，例如 `#project-x`。

<!-- ## Code blocks -->
## 代码块

<!-- Use fenced code blocks with a language identifier when useful: -->
使用语言标识和代码块来书写代码：

````markdown
```ts
const visible = memo.visibility === "PUBLIC";
```
````

<!-- ## Checklists -->
## 待办清单

<!-- Task lists are especially useful in Memos because they turn ordinary notes into lightweight work queues: -->

任务列表在 Memos 中十分有用，因为它可以将普通的笔记变为工作清单：

<!-- ```markdown
- [ ] Draft release notes
- [ ] Review production config
- [x] Create backup
``` -->

```markdown
- [ ] 起草发布说明
- [ ] 复核生产环境配置
- [x] 创建备份
```

<!-- ## Writing tips -->
## 写作建议

<!-- - keep one memo focused on one topic or update -->
- 每条笔记都应该专注于一个话题或一次内容更新。
<!-- - use headings in longer memos so they remain readable -->
- 在长笔记中使用标题，以保持可读性。
<!-- - prefer plain Markdown over screenshots of text -->
- 相比于文本截图，最好使用 Markdown。
<!-- - use tags consistently so search and shortcuts stay useful -->
- 坚持使用标签，这可以保持搜索和捷径始终好用。
<!-- - choose visibility carefully before sharing externally -->
- 外部分享时谨慎选择可见性。
<!-- - use code fences and blockquotes to make technical notes easier to scan later -->
- 使用代码块和块引用，更便于科技文章日后阅读。
