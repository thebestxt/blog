---
title: 二进制
description: 在 Linux、MacOS 或是 Windows 上，以原生二进制文件的形式安装和运行 Memos
---

<!-- # Binary -->
# 二进制

<!-- > Install and run Memos as a native binary on Linux, macOS, or Windows. -->
> 在 Linux、MacOS 或是 Windows 上，以原生二进制文件的形式安装和运行 Memos

当你不想使用 Docker，或是在主机上直接管理了很多服务时，Memos 更适合用二进制的方式运行。
<!-- Running Memos as a binary is useful when you do not want Docker in the stack or when you already manage services directly on the host. -->

<!-- ## Supported platforms -->
## 支持的平台

<!-- Pre-built binaries are available for: -->
预构建二进制文件在下列平台可用：

<!-- - Linux: `amd64`, `arm64`, `armv7` -->
- Linux：`amd64`、`arm64`、`armv7`
<!-- - macOS: Intel and Apple Silicon -->
- macOS：Intel 和 Apple 芯片
<!-- - Windows: `amd64` -->
- Windows：`amd64`

<!-- Release artifacts are published from the upstream GitHub releases page. -->
构建产物已发布在 Github release 页面上。

<!-- ## Typical flow -->
## 经典流程

<!-- 1. download the archive for your platform -->
1. 按你的平台，下载合适的文件
<!-- 2. extract the binary -->
2. 将二进制文件解压出来
<!-- 3. choose a persistent data directory -->
3. 选择一个可持久化的数据目录
<!-- 4. set `MEMOS_*` variables or flags -->
4. 设置 `MEMOS_*` 变量或标记
<!-- 5. run the binary under a service manager -->
5. 使用服务管理器运行二进制文件

<!-- ## Basic run command -->
## 基本运行命令

```bash
./memos --port 5230 --data /var/lib/memos
```

<!-- Defaults worth knowing: -->
默认设置：

<!-- - port `8081` -->
- 端口 `8081`
<!-- - SQLite database -->
- SQLite 数据库
<!-- - local data directory for DB and assets -->
- 数据库和资源的本地目录

<!-- ## External databases -->
## 外部数据库

<!-- Examples: -->
支持使用外部数据库，例如：

```bash
./memos \
  --driver mysql \
  --dsn "user:password@tcp(localhost:3306)/memos"
```

```bash
./memos \
  --driver postgres \
  --dsn "postgres://user:password@localhost:5432/memos?sslmode=disable"
```

<!-- ## Service management -->
## 服务管理器

<!-- Binary installs work best when paired with: -->
二进制安装最好和如下服务管理器配合使用：

<!-- - `systemd` on Linux -->
- Linux 上的 `systemd`
<!-- - `launchd` on macOS -->
- MacOS 上的 `launchd`
<!-- - a Windows service wrapper or supervisor -->
- 一个 Windows 服务的封装器或管理器

<!-- ## Why choose the binary path -->
## 为什么使用二进制

<!-- - no container runtime dependency -->
- 不依赖容器运行时
<!-- - easy to integrate with existing host-level process supervision -->
- 易于与现有的机器级别的监控集成
<!-- - straightforward debugging and local inspection -->
- 本地检查和调试更加直观

<!-- ## What you must manage yourself -->
## 需要你自己做的事

<!-- - upgrades and rollbacks -->
- 升级和回滚
<!-- - process supervision -->
- 进程监控
<!-- - data directory ownership and permissions -->
- 数据目录的所有权和权限
<!-- - reverse proxy and HTTPS in production -->
- 生产环境的反向代理和 HTTPS
