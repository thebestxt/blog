---
title: 安装
description: 准备本地的 Memos 代码开发环境
---

# 安装

<!-- > Prepare a local environment for working on the Memos codebase. -->
> 准备本地的 Memos 代码开发环境

<!-- You need both the backend and frontend toolchains available locally. -->
你需要在本地准备好前端和后端的开发工具链。

<!-- ## Core tools -->
## 核心工具

- Go 1.25+
- Node.js 22+
- pnpm 10+
- Git
<!-- - additional repo tooling such as `buf` when you work on generated API code -->
- 当处理生成的 API 代码时，可以使用诸如 `buf` 之类的工具。

<!-- ## Setup flow -->
## 安装流程

<!-- 1. clone the repository -->
1. 克隆代码库
<!-- 2. install backend and frontend dependencies -->
2. 安装前后端依赖
<!-- 3. confirm Go builds successfully -->
3. 确认 Go 构建成功
<!-- 4. choose SQLite first unless you specifically need MySQL or PostgreSQL testing -->
4. 除非你对 MySQL 和 PostgreSQL 有特别的测试需求，否则先试用 SQLite

<!-- ## Typical commands -->
## 安装命令
```bash
git clone https://github.com/usememos/memos.git
cd memos
go mod download
cd web
pnpm install
```

<!-- If you are working on protocol or generated API changes, also install the tooling required by the upstream repo for code generation and linting. -->

如果您正在处理协议或生成的 API 变更，还需要安装上游代码库所需的代码生成和代码检查工具。