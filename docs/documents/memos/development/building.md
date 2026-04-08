---
title: 构建
description: 构建前端和后端，用于本地测试或发布准备。
---

<!-- # Building -->
# 构建

<!-- > Build the frontend and backend for local testing or release preparation. -->
> 构建前端和后端，用于本地测试或发布准备。

<!-- Memos combines a frontend build with a backend binary. Local build work should confirm both pieces still fit together. -->

Memos 将前端构建产物合并到了后端的二进制文件中。本地构建时应确认二者是否成功合并。

<!-- ## Typical build sequence -->
## 一般的构建流程

```bash
cd web
pnpm install
pnpm release
cd ..
go build -o build/memos ./cmd/memos
```

<!-- ## What to verify -->
## 需要验证的事项

<!-- - the frontend build completes cleanly -->
- 前端顺利构建
<!-- - the backend binary starts -->
- 后端二进制文件启动
<!-- - local configuration still works with your chosen database -->
- 本地的配置在你选择的数据库上依然好用
<!-- - any generated assets or code are up to date -->
- 生成的资源和代码是最新的

<!-- ## Common variants -->
## 常见的变体

<!-- - use `go build -o memos ./cmd/memos` for quick local builds -->
- 使用 `go build -o memos ./cmd/memos` 来进行快速本地构建
<!-- - use versioned linker flags for release-oriented builds -->
- 使用带版本的标记进行面向发布的构建
<!-- - cross-compile only when you actually need alternate target binaries -->
- 当需要不同平台的二进制文件时，进行交叉编译
