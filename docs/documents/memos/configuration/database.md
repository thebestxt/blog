---
title: 数据库
description: Memos 的 SQLite、MySQL、和 PostgreSQL 配置。
---

<!-- # Database -->
# 数据库

<!-- > SQLite, MySQL, and PostgreSQL configuration for Memos. -->
> Memos 的 SQLite、MySQL、和 PostgreSQL 配置。

<!-- Memos supports three database backends: -->
Memos 支持三种数据库后端：

<!-- - `sqlite` for the default single-instance setup -->
- `sqlite`：单实例安装的默认选项
<!-- - `mysql` for managed or larger deployments -->
- `mysql` 用于托管的或大型部署
<!-- - `postgres` for managed or larger deployments -->
- `postgres` 用于托管的或大型部署

## SQLite

<!-- SQLite is the default and the best fit for most personal deployments or small teams running a single node. -->

SQLite 对于大多数的个人或是小团队，只运行单个节点的部署时，是默认的也是最适合的选择。

<!-- Useful defaults in Memos include WAL mode and a busy timeout, which help reduce common lock contention problems. -->
Memos 有很实用的默认设置，包括 WAL 模式和忙碌超时，这有助于减少常见的锁争用问题。

<!-- Typical SQLite setup: -->
典型的 SQLite 设置：

```bash
MEMOS_DRIVER=sqlite MEMOS_DATA=/var/opt/memos memos
```

<!-- If you need an explicit file path: -->
如果你需要显示指定文件路径：

```bash
MEMOS_DRIVER=sqlite MEMOS_DSN=/opt/memos/memos.db memos
```

<!-- SQLite is usually enough when: -->
如下条件下，SQLite 通常够用：

<!-- - one instance handles all writes -->
- 一个实例处理所有的写操作。
<!-- - your dataset is modest -->
- 数据集不大。
<!-- - operational simplicity matters more than cluster-style scaling -->
- 操作的便捷性比集群扩展更重要。

<!-- ## MySQL and PostgreSQL -->
## MySQL 和 PostgreSQL

<!-- Use MySQL or PostgreSQL when: -->
下列时候，你可以使用 MySQL 或 PostgreSQL：

<!-- - you want managed backups and tooling -->
- 你希望管理备份和工具
<!-- - you already operate a database server -->
- 你有正在运行的数据库服务
<!-- - you expect larger datasets or more operational controls -->
- 你希望拥有更大的数据集，或是更多可选的控制项
<!-- - you do not want the application host to carry the database file locally -->
- 你不希望数据库文件在宿主机本地存储

<!-- Examples: -->
举例：

```bash
MEMOS_DRIVER=mysql \
MEMOS_DSN="memos_user:password@tcp(db:3306)/memos?charset=utf8mb4&parseTime=True&loc=Local" \
memos
```

```bash
MEMOS_DRIVER=postgres \
MEMOS_DSN="postgres://memos_user:password@db:5432/memos?sslmode=disable" \
memos
```

<!-- ## Selection guidance -->
## 如何选择

<!-- - choose SQLite for one-node simplicity -->
- 单节点选择 SQLite，一切从简
<!-- - choose MySQL or PostgreSQL for operational flexibility -->
- 选择 MySQL 或 PostgreSQL，为了灵活性
<!-- - keep backups aligned with your database choice -->
- 确保备份与您选择的数据库保持一致。
<!-- - if you store attachments outside the database, back those up separately -->
- 如果将附件存储在数据库之外，请单独备份这些附件。

<!-- ## Performance implications -->
## 性能表现影响

<!-- Database choice changes where bottlenecks show up: -->
数据库的选择会影响出现瓶颈的时机：

<!-- - SQLite tends to surface write contention first -->
- SQLite 通常会先暴露出写入争用问题
<!-- - MySQL and PostgreSQL push complexity into networked DB operations and tuning -->
- MySQL 和 PostgreSQL 则将复杂性推向了网络数据库操作和性能优化的方向
<!-- - attachment storage can dominate recovery and backup time even when the DB is healthy -->
- 即使数据库运行状况良好，附件存储也可能导致恢复和备份时间过长
