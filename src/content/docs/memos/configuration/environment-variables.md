---
title: '环境变量'
slug: 'memos/configuration/environment-variables'
---

<!-- # Environment Variables -->

<!-- > Reference for the most important `MEMOS_*` runtime settings. -->
> 最重要的 `MEMOS_*` 环境变量的运行时配置参考。

<!-- Memos maps runtime flags to environment variables with the `MEMOS_` prefix. In production, environment variables are usually the cleanest way to keep deployment config explicit and repeatable. -->

Memos 将运行时标记映射为以 `MEMOS_` 为前缀的环境变量。在生产环境中，环境变量通常是保持部署配置清晰明确且可重复的最简洁的方式。

<!-- ## Reference -->
## 参考

<!-- All flags and their corresponding environment variables: -->
所有的标记，以及其对应的环境变量：

<!-- | Flag | Environment variable | Default | Purpose |
| --- | --- | --- | --- |
| `--port` | `MEMOS_PORT` | `8081` | HTTP listen port |
| `--addr` | `MEMOS_ADDR` | `` | Bind address (empty = all interfaces) |
| `--unix-sock` | `MEMOS_UNIX_SOCK` | `` | Unix socket path |
| `--data` | `MEMOS_DATA` | auto | Data directory |
| `--driver` | `MEMOS_DRIVER` | `sqlite` | Database backend (`sqlite`, `mysql`, `postgres`) |
| `--dsn` | `MEMOS_DSN` | auto | Database connection string |
| `--instance-url` | `MEMOS_INSTANCE_URL` | `` | Public instance URL |
| `--demo` | `MEMOS_DEMO` | `false` | Demo mode | -->

| 标记 | 环境变量 | 默认值 | 意义 |
| --- | --- | --- | --- |
| `--port` | `MEMOS_PORT` | `8081` | HTTP 端口 |
| `--addr` | `MEMOS_ADDR` | ` ` | 地址绑定 (为空则为全部接口) |
| `--unix-sock` | `MEMOS_UNIX_SOCK` | ` ` | Unix 套接字路径 |
| `--data` | `MEMOS_DATA` | auto | 数据目录 |
| `--driver` | `MEMOS_DRIVER` | `sqlite` | 数据库后端 (`sqlite`, `mysql`, `postgres`) |
| `--dsn` | `MEMOS_DSN` | auto | 数据库连接字符串 |
| `--instance-url` | `MEMOS_INSTANCE_URL` | ` ` | 实例公共 URL |
| `--demo` | `MEMOS_DEMO` | `false` | Demo 模式 |

<!-- ### Data directory defaults -->
### 默认的数据目录

<!-- `MEMOS_DATA` resolves automatically when not set: -->
`MEMOS_DATA` 未设置时会自动解析到：

- **Windows**: `%ProgramData%\memos`
<!-- - **Docker**: `/var/opt/memos` (when writable) -->
- **Docker**: `/var/opt/memos`（当可写时）
<!-- - **Linux / macOS**: current directory (`.`) -->
- **Linux / macOS**: 当前路径（`.`）

<!-- ### DSN defaults -->
### 默认的 DSN

<!-- When `MEMOS_DRIVER=sqlite` and `MEMOS_DSN` is empty, the database file defaults to `{MEMOS_DATA}/memos_prod.db`. For MySQL and PostgreSQL, `MEMOS_DSN` is required. -->
当 `MEMOS_DRIVER=sqlite` 合 `MEMOS_DSN` 为空时，数据库文件默认是 `{MEMOS_DATA}/memos_prod.db`。对于 MySQL 和 PostgreSQL， `MEMOS_DSN` 是必填的。

<!-- ## Priority order -->
## 优先级

<!-- 1. Command-line flags (highest) -->
1. 命令行标记（最高）
<!-- 2. Environment variables -->
2. 环境变量
<!-- 3. Default values (lowest) -->
3. 默认值（最低）

<!-- An explicit flag always wins over the environment variable for the same setting. -->
对于相同的设置，显式的标记始终优先于环境变量。

<!-- ## Practical guidance -->
## 实用指南

<!-- - set `MEMOS_INSTANCE_URL` whenever the app sits behind a proxy -->
- 当 Memos 应用在代理之下时，设置 `MEMOS_INSTANCE_URL`。
<!-- - prefer explicit `MEMOS_DRIVER` and `MEMOS_DSN` when you are not using SQLite defaults -->
- 不使用 SQLite 相关的默认值时，请显式指定 `MEMOS_DRIVER` 和 `MEMOS_DSN`。
<!-- - keep secrets such as database credentials outside committed compose files -->
- 将数据库凭据等保密信息保存在已提交的 Compose 文件之外。
<!-- - treat these values as part of deployment config and back them up accordingly -->
- 平等对待这些值和其它部署配置，同样进行备份。

<!-- ## Common patterns -->
## 常见模式

<!-- SQLite with explicit data directory: -->
SQLite 和显示的数据目录：

```bash
export MEMOS_DRIVER=sqlite
export MEMOS_DATA=/var/opt/memos
./memos
```

外部的 PostgreSQL：
<!-- External PostgreSQL: -->

```bash
export MEMOS_DRIVER=postgres
export MEMOS_DSN="postgres://user:password@db:5432/memos?sslmode=disable"
export MEMOS_INSTANCE_URL=https://memos.example.com
./memos
```

Nginx 和 Unix 套接字（对本地反向代理很有用）：
<!-- Unix socket with Nginx (useful for local reverse proxy): -->

```bash
export MEMOS_UNIX_SOCK=/var/run/memos.sock
export MEMOS_DATA=/var/lib/memos
export MEMOS_INSTANCE_URL=https://memos.example.com
./memos
```

<!-- Nginx upstream for the socket: -->
处于套接字上游的 Nginx：

```nginx
upstream memos {
    server unix:/var/run/memos.sock;
}
```
