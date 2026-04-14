---
title: FAQ
description: 一些关于 Memos 的运行和使用的常见问题
---

# FAQ

<!-- > Common questions about running and using Memos. -->
> 一些关于 Memos 的运行和使用的常见问题

<!-- ## Is Memos open source? -->
## Memos 是开源的吗？

<!-- Yes. Memos is released under the MIT License. -->
是的，Memos 基于 MIT 协议发布。

<!-- ## Where is my data stored? -->
## 我的数据存在哪？

<!-- Data is stored in your own database. Attachments can live in the database, on the local filesystem, or in S3-compatible storage. -->
数据存放在你自己的数据库中。附件可以存放在数据库中，或者是本地的文件系统，抑或是 S3 兼容的存储系统。

<!-- ## Does Memos have an API? -->
## Memos 是否有 API？

<!-- Yes. Memos provides REST and gRPC APIs. See the [API reference](/docs/api). -->
是的，Memos 提供了 REST 和 gRPC 接口。你可以查阅 [API 参考](https://usememos.com/docs/api/latest)。

<!-- ## Is there a demo? -->
## 是否有 demo？

<!-- Yes. You can try the live demo at https://demo.usememos.com. -->
是的。你可以在 [https://demo.usememos.com](https://demo.usememos.com) 试用 demo。

<!-- ## What is the easiest way to run it? -->
## 最简单的运行方式是？

<!-- For most users, Docker with a mounted data directory is the fastest and simplest starting point. -->
对于大多数用户来说，Docker 配合挂载数据目录是最快也是最简单的切入点。

<!-- ## Should I use SQLite or MySQL/PostgreSQL? -->
## 我是否可以使用 SQLite/MySQL/PostgreSQL？

<!-- SQLite is a strong default for a single-instance deployment. Use MySQL or PostgreSQL when you want an external managed database or more operational flexibility. -->
SQLite 对于单实例部署而言是一个很好的默认选项。当你需要使用外部数据库，或是在部署上拥有更高的灵活性，可以使用 MySQL 或 PostgreSQL。

<!-- ## Can I disable public memos? -->
## 我可以禁用公开笔记吗？

<!-- Yes. If your instance is private, disabling public visibility is a sensible default. -->
可以的。如果你的实例是私有的，公开笔记默认不可见。
