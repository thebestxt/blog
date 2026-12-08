---
title: '集成 Telegram 机器人'
slug: 'memos2025/docs/integration/telegram-bot'
---

<!-- ---
title: Integration with Telegram Bot
--- -->

**[Memogram](https://github.com/usememos/telegram-integration)** 是一种易于使用的集成服务，用于将 Telegram 机器人的消息和图像同步到你的 Memos 中。

<!-- **[Memogram](https://github.com/usememos/telegram-integration)** is an easy to use integration service for syncing messages and images from a Telegram bot into your Memos. -->

## 前提条件
- 跟随文档 [如何创建机器人（How Do I Create a Bot）](https://core.telegram.org/bots#how-do-i-create-a-bot) 创建一个 **Telegram 机器人**。
<!-- - Follow the [How Do I Create a Bot](https://core.telegram.org/bots#how-do-i-create-a-bot) to create a **Telegram Bot**. -->
- 跟随指引 [Obtain Your Bot Token](https://core.telegram.org/bots/tutorial#obtain-your-bot-token) 获取你的机器人令牌。
<!-- - Get your **bot token** with [Obtain Your Bot Token](https://core.telegram.org/bots/tutorial#obtain-your-bot-token). -->

## 安装
<!-- ## Installation -->

从 [Releases](https://github.com/usememos/telegram-integration/releases) 页面下载符合你操作系统要求的二进制文件。
<!-- Download the binary files for your operating system from the [Releases](https://github.com/usememos/telegram-integration/releases) page. -->

## 配置
<!-- ## Configuration -->

在项目根目录创建一个 `.env` 文件，添加如下配置：
<!-- Create a `.env` file in the project's root directory and add the following configuration: -->

```
SERVER_ADDR=dns:localhost:5230
BOT_TOKEN=your_telegram_bot_token
```

`SERVER_ADDR` 需要是一个 Memos 正在运行着的 gRPC 服务地址。它需要遵循 [gRPC 名称解析规范](https://github.com/grpc/grpc/blob/master/doc/naming.md)。

<!-- The `SERVER_ADDR` should be a gRPC server address that the Memos is running on. It follows the [gRPC Name Resolution](https://github.com/grpc/grpc/blob/master/doc/naming.md). -->

## 使用
<!-- ## Usage -->

### 启动 `memogram`
<!-- ### Starting `memogram` -->

1. 下载并解压二进制文件。
<!-- 1. Download and extract the released binary file; -->
2. 在二进制文件的同目录下创建一个 `.env` 文件。
<!-- 2. Create a `.env` file in the same directory as the binary file; -->
3. 在终端中运行可执行文件：
<!-- 3. Run the executable in the terminal: -->

```sh
./memogram
```

4. 当机器人开始运行，你就可以通过你的 Telegram 机器人和它进行交互了。
<!-- 4. Once the bot is running, you can interact with it via your Telegram bot. -->

### 交互命令
<!-- ### Interaction Commands -->

- `/start <access_token>`：使用你的 Memos 访问令牌启动机器人。
<!-- - `/start <access_token>`: Start the bot with your Memos access token. -->
- 发送文字消息：将消息内容保存为记录。
<!-- - Send text messages: Save the message content as a memo. -->
- 发送文件（照片、文档等）：将文件保存为记录中的资源。
<!-- - Send files (photos, documents): Save the files as resources in a memo. -->
