---
title: 从源代码构建
description: 为了开发、测试或是定制化部署，在本地构建 Memos。
---

<!-- # Build From Source -->
# 从源代码构建

<!-- > Build Memos locally for development, testing, and custom deployments.  -->
> 为了开发、测试或是定制化部署，在本地构建 Memos。

<!-- Building from source is the right path when you want to contribute to Memos, test local changes, or produce a custom build. -->

当你想要为 Memos 提交贡献、测试本地变更或是定制化开发时，从源代码构建是一个正确的路子。

<!-- ## Prerequisites -->
## 先决条件

- Go 1.25+
- Node.js 22+
- pnpm 10+
- Git

<!-- ## Typical workflow -->
## 典型流程

```bash
git clone https://github.com/usememos/memos.git
cd memos
cd web
pnpm install
pnpm release
cd ..
go build -o build/memos ./cmd/memos
```

<!-- Run the result: -->
运行：

```bash
./build/memos
```

<!-- Memos listens on `http://localhost:8081` by default. -->
Memos 默认会监听 `http://localhost:8081`。

<!-- ## What the build is doing -->
## 构建过程做了什么

<!-- - frontend assets are produced first -->
- 首先生成前端资源
<!-- - the backend binary is built afterward -->
- 然后构建后端的二进制文件
<!-- - release-oriented builds embed frontend assets into the binary -->
- 如果构建是面向发布的，前端资源将会嵌入二进制文件中

<!-- ## Local development -->
## 本地开发

<!-- Common development flow: -->
通常的本地开发流程：

<!-- - run the backend locally with `go run ./cmd/memos` -->
- 在本地运行后端程序：`go run ./cmd/memos`
<!-- - run the frontend dev server if the upstream repo expects it -->
- 如果有需要，则运行前端服务器。
<!-- - use SQLite first unless you are actively testing MySQL or PostgreSQL behavior -->
- 除非有使用 MySQL 或 PostgreSQL 的需求，首先使用 SQLite
<!-- - run tests before opening a PR -->
- 在提 PR 之前执行测试

<!-- ## When source builds make sense -->
## 何时需要从源码构建

<!-- - you need a custom patch or fork -->
- 你需要一个定制的版本或分支
<!-- - you want to debug or profile the application -->
- 你想要调试或分析 Memos 程序
<!-- - you are contributing code or docs -->
- 你想要为代码或文档提交贡献
<!-- - you want to embed a frontend build tied to a specific backend change -->
- 你希望嵌入另一个前端版本，这个前端与特定的后端更改相关联

<!-- ## Before production use -->
## 在使用生产版本前

<!-- - build from a tagged or pinned revision -->
- 使用打了 tag 的或已固定的版本构建
<!-- - set explicit environment variables for instance URL and database -->
- 为实例 URL 和数据库显示地设置环境变量
<!-- - run a smoke test after build -->
- 构建后执行冒烟测试
<!-- - keep backups before deploying a new binary -->
- 部署新的二进制文件之前保留备份
