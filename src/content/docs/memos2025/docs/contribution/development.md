---
title: '为 Memos 贡献代码'
slug: 'memos2025/docs/contribution/development'
---

<!-- ---
title: Contribute to Memos
--- -->

Memos 采用精心设计的技术栈构建。它针对开发人员体验进行了优化，并且非常容易开始编写代码：

<!-- Memos is built with a curated tech stack. It is optimized for developer experience and is very easy to start working on the code: -->

- 无外部依赖。
<!-- - It has no external dependency. -->
- 无需任何配置。
<!-- - It requires zero config. -->

## 前提条件
<!-- ## Prerequisite -->

- [Go](https://go.dev/)
- [Node.js](https://nodejs.org)
- [pnpm](https://pnpm.io)

## 步骤
<!-- ## Steps -->

1. 克隆仓库
<!-- 1. Clone the repo -->

```sh
git clone https://github.com/usememos/memos
```

2. 构建后端程序
<!-- 2. Build and run backend server -->

```sh
sh scripts/build.sh
```

构建成功后，使用构建产物运行服务端程序。
<!-- After a successful build, run the server following the build outputs. -->

3. 启动前端程序
<!-- 3. Start frontend -->

```sh
cd web && pnpm i && pnpm dev
```

现在 Memos 应该运行在 <http://localhost:3001>。
<!-- Memos should now be running at <http://localhost:3001>. -->
