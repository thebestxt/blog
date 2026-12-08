---
title: '标签'
slug: 'memos/usage/tags'
---

<!-- # Tags -->

<!-- > Organize memos with hashtags and filter them with searchable metadata. -->
> 使用“#标签”组织笔记，使用便于搜索的元数据进行过滤。

<!-- Tags are created directly from memo content. Write `#tagname` anywhere in a memo and Memos extracts it automatically. -->

标签来自于笔记内容。在笔记中直接写 `#标签名`，Memos 会自动提取标签。

<!-- ## Tag basics -->
## 标签基础

<!-- ```markdown
Working on the #backend API today.
This relates to #project-alpha and #development.

Meeting with #team tomorrow to discuss #roadmap.
``` -->

```markdown
今天在开发 #后端 接口。
相关事宜：#alpha项目  #开发

明天与 #团队 开会讨论一下 #路线图。
```

<!-- ## Good tag habits -->
## 使用标签的好习惯

<!-- - pick a consistent case style -->
- 使用一致的大小写习惯。
<!-- - avoid near-duplicate tags for the same concept -->
- 避免给相似的概念使用近乎相同的标签。
<!-- - use hyphens for multi-word tags -->
- 多个单词的标签请使用连字符（-）。
<!-- - prefer a small, predictable vocabulary over endless one-off tags -->
- 比起无数个只用一次的“一次性”标签，我更喜欢在有限度的词汇表中挑选标签名。

<!-- ## Filters -->
## 筛选器

<!-- Memos also supports richer filtering beyond plain text search. Saved filters and shortcuts can combine tags with memo properties. -->

比纯文本搜索更强的是，Memos 支持丰富的筛选器。通过保存好的过滤器和捷径，可以将标签和笔记属性组合起来作为筛选条件。

<!-- Examples: -->
例如：

```txt
tag in ["工作"]
tag in ["工作"] && visibility == "PRIVATE"
has_incomplete_tasks
has_link
tags.exists(t, t.startsWith("project"))
```

<!-- ## When tags help most -->
## 下列情景中，标签大有用处

<!-- - ongoing projects -->
- 进行中的项目
<!-- - meeting notes -->
- 会议笔记
<!-- - recurring areas of work -->
- 工作中反复出现的事项
<!-- - public knowledge you want to group consistently -->
- 你希望归为一类的公共发布的内容

<!-- ## Related workflows -->
## 工作流程相关

<!-- - use [shortcuts](/docs/usage) to save filters you run often -->
- 使用 [捷径](/documents/memos/usage/shortcuts/) 来保存你经常使用的筛选器。
<!-- - combine tags with [search](/docs/usage/search-archive) when browsing older memos -->
- 当浏览旧的笔记内容时，在[搜索](/documents/memos/usage/search-archive/)中组合使用标签。
<!-- - align tag naming with how your team expects to browse content -->
- 标签的命名方式应适配你的团队的浏览习惯。
