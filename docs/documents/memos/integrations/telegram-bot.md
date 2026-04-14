---
title: Telegram 机器人
description: 通过 Memogram 同步 Telegram 的 消息和图片
---

# Telegram 机器人

<!-- > Sync Telegram messages and images into Memos with Memogram. -->
> 通过 Memogram 同步 Telegram 的 消息和图片

<!-- Memogram is the Telegram integration for Memos. It syncs text and images from a Telegram bot into your Memos instance. -->

Memogram 是 Memos 的 Telegram 集成。它会通过 Telegram 机器人将文字和图片同步到你的 Memos 实例上。

<!-- Repository and releases: -->
仓库和 releases：

```text
https://github.com/usememos/telegram-integration
https://github.com/usememos/telegram-integration/releases
```

<!-- ## Prerequisites -->
## 准备

<!-- - A running Memos instance -->
- 一个正在运行的 Memos 实例
<!-- - A Telegram bot token -->
- 一个 Telegram 机器人 token

<!-- ## Configuration -->
## 配置

<!-- Create a `.env` file and set: -->
创建一个 `.env` 文件，并进行如下设置：

```text
SERVER_ADDR=dns:localhost:5230
BOT_TOKEN= 你的 Telegram 机器人 token
BOT_PROXY_ADDR=https://api.your_proxy_addr.com
ALLOWED_USERNAMES=user1,user2,user3
```

<!-- ### Configuration options -->
### 配置选项

<!-- - `SERVER_ADDR`: gRPC address where Memos is running. -->
- `SERVER_ADDR`: Memos 的 gRPC 地址。
<!-- - `BOT_TOKEN`: Telegram bot token. -->
- `BOT_TOKEN`: Telegram 机器人 token。
<!-- - `BOT_PROXY_ADDR`: Optional proxy for Telegram API. -->
- `BOT_PROXY_ADDR`: Telegram API 的代理（可选）
<!-- - `ALLOWED_USERNAMES`: Optional comma-separated list of allowed usernames (without `@`). -->
- `ALLOWED_USERNAMES`: 允许访问的用户名，逗号分隔（可选）（不带 `@`）。

<!-- When `ALLOWED_USERNAMES` is set, only those users can use the bot. -->
当设置了 `ALLOWED_USERNAMES`，则只有这些用户可以使用。

<!-- ## Run Memogram -->
## 运行 Memogram

<!-- ### Binary -->
## 二进制

<!-- 1. Download the release binary. -->
1. 下载二进制文件。
<!-- 2. Put `.env` next to the binary. -->
2. 将 `.env` 文件放在二进制文件的同目录下。
<!-- 3. Run: -->
3. 运行：

```sh
./memogram
```

### Docker

```sh
docker build -t memogram .
docker run -d --name memogram \
  -e SERVER_ADDR=dns:localhost:5230 \
  -e BOT_TOKEN=你的 Telegram 机器人 token \
  memogram
```

### Docker Compose

```yaml
services:
  memogram:
    env_file: .env
    build: memogram
    container_name: memogram
```

<!-- ## Commands -->
## 命令

<!-- - `/start <access_token>`: Authenticate with your Memos access token. -->
- `/start <access_token>`: 通过你的 Memos 令牌认证。
<!-- - Send text: Saves the message as a memo. -->
- Send text: 将消息保存为笔记。
<!-- - Send files: Saves files as resources attached to a memo. -->
- Send files: 将文件保存为资源，并附加到笔记上。
<!-- - `/search <words>`: Search your memos. -->
- `/search <words>`: 检索你的笔记。
