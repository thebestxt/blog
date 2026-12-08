---
title: '配置'
slug: 'memos/configuration'
---

<!-- # Configuration -->

<!-- > Configure server behavior, storage, authentication, and environment variables. -->
> 配置服务行为、存储、身份验证，以及环境变量。

<!-- Memos can be configured through command-line flags, `MEMOS_*` environment variables, and instance-level settings managed in the UI or API. -->

Memos 可以通过命令行标志、`MEMOS_*` 环境变量、界面或 API 管理的实例级配置项来配置。

<!-- ## Common runtime settings -->
## 通用的运行时配置

<!-- | Flag | Environment | Purpose |
| --- | --- | --- |
| `--port` | `MEMOS_PORT` | HTTP port |
| `--addr` | `MEMOS_ADDR` | bind address |
| `--unix-sock` | `MEMOS_UNIX_SOCK` | Unix socket path |
| `--data` | `MEMOS_DATA` | data directory |
| `--driver` | `MEMOS_DRIVER` | database backend |
| `--dsn` | `MEMOS_DSN` | database connection string |
| `--instance-url` | `MEMOS_INSTANCE_URL` | public instance URL |
| `--demo` | `MEMOS_DEMO` | demo mode | -->

| 标记 | 环境变量 | 意义 |
| --- | --- | --- |
| `--port` | `MEMOS_PORT` | HTTP 端口 |
| `--addr` | `MEMOS_ADDR` | 地址绑定 |
| `--unix-sock` | `MEMOS_UNIX_SOCK` | Unix 套接字路径 |
| `--data` | `MEMOS_DATA` | 数据目录 |
| `--driver` | `MEMOS_DRIVER` | 数据库后端 |
| `--dsn` | `MEMOS_DSN` | 数据库连接字符串 |
| `--instance-url` | `MEMOS_INSTANCE_URL` | 实例公共 URL |
| `--demo` | `MEMOS_DEMO` | demo 模式 |

<!-- ## Configuration layers -->
## 配置层级

<!-- - runtime flags and environment variables control server startup -->
- 运行时标记和环境变量来控制服务器启动
<!-- - instance settings control storage, registration, and some auth behavior -->
- 实例配置控制存储、注册和一些认证行为
<!-- - reverse proxy settings affect HTTPS, cookie behavior, and public URL correctness -->
- 反向代理配置影响 HTTPS、cookie 行为和公共 URL 的正确性

<!-- ## Related topics -->
## 相关主题

<!-- - [Environment Variables](/docs/configuration/environment-variables) -->
- [环境变量](/documents/memos/configuration/environment-variables/)
<!-- - [Database](/docs/configuration/database) -->
- [数据库](/documents/memos/configuration/database/)
<!-- - [Storage](/docs/configuration/storage) -->
- [存储](/documents/memos/configuration/storage/)
<!-- - [Authentication](/docs/configuration/authentication) -->
- [认证](/documents/memos/configuration/authentication/)
<!-- - [Security](/docs/configuration/security) -->
- [安全](/documents/memos/configuration/security/)
