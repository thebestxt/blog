---
title: '快速开始'
slug: 'memos/getting-started'
---

<!-- # Getting Started -->

<!-- > Run Memos locally, create the first admin user, and publish your first memo. -->
> 本地运行 Memos，创建第一个管理员用户，发布第一条笔记。

<!-- Memos is designed to be usable within minutes. The shortest path is Docker with SQLite and a local data volume, then you can harden deployment and storage once the instance is up. -->

Memos 从一开始就设计为很快就能上手的样子。最快启动的方式是 Docker，附加一个 SQLite 和一个本地的数据卷。服务启动后，你可以对部署和存储进行加固。

<!-- ## Prerequisite -->
## 先决条件

<!-- - Docker installed on the machine running Memos -->
- 在你要安装 Memos 的机器上安装 Docker

<!-- ## 1. Start a local instance -->
## 1. 启动一个本地实例

```bash
docker run -d \
  --name memos \
  -p 5230:5230 \
  -v ~/.memos:/var/opt/memos \
  neosmemo/memos:stable
```

<!-- What this gives you: -->
执行上述命令，你会得到：

<!-- - `5230` exposed on the host -->
- 当前主机暴露 `5230` 端口
<!-- - a persistent data directory at `~/.memos` -->
- 一个持久化数据目录 `~/.memos`
<!-- - SQLite by default -->
- 默认的数据库 SQLite
<!-- - one container that is easy to inspect and replace -->
- 一个易于检查和更换的容器

<!-- If you want a checked-in deployment file, use [Docker Compose](/docs/deploy/docker-compose). If you are contributing or need a custom build, use [Build From Source](/docs/deploy/development). -->

如果你想要一个版本化的部署文件，你可以使用[Docker Compose](/documents/memos/deploy/docker-compose/)。如果你正在为 Memos 贡献代码，或者是需要一个自定义的构建版本，你可以[从源代码构建](/documents/memos/deploy/development/)。

<!-- ## 2. Verify the instance -->
## 2. 验证启动的实例

<!-- Open the UI after the container starts: -->
容器启动后，打开用户界面：

<!-- - Docker default: `http://localhost:5230` -->
- 使用 Docker 启动：`http://localhost:5230`
<!-- - Binary default: `http://localhost:8081` -->
- 使用二进制文件启动：`http://localhost:8081`

<!-- If you want to verify the service from the terminal first: -->
如果你想要先在终端中验证一下这个服务：

```bash
docker logs memos
```

<!-- ## 3. Create the first admin account -->
## 3. 创建第一个管理员账号

<!-- The first user becomes the host admin and can configure registration, authentication, storage, and other global settings. -->
第一个用户将会成为当前站点的管理员，可以对注册、认证、存储等进行全局配置。

<!-- Recommended first actions: -->
推荐你先：

- 使用健壮的密码
<!-- - use a strong password -->
<!-- - confirm the instance URL if the app will sit behind a reverse proxy -->
- 如果当前实例要配置到反向代理商，先确认实例的 url。
<!-- - decide whether user registration should remain disabled or be opened later -->
- 决定是否开放注册，是保持禁用还是稍后开放。
<!-- - decide whether public memos should be allowed at all -->
- 决定是否允许公开笔记。

<!-- ## 4. Create your first memo -->
## 4. 创建你的第一条笔记

<!-- Use the editor at the top of the home page and try a memo that exercises the main features: -->
使用首页顶部的编辑器，尝试写一条笔记。

````markdown
# 欢迎来到 Memos

这是我的第一条笔记

## 任务
- [x] 安装 Memos
- [ ] 写一条笔记

## 标签
尝试 #memos 和 #getting-started

## 代码
```ts
console.log("hello from memos");
```
````

<!-- Useful things to try immediately: -->
下面是一些很有用的事，建议立即尝试一下：

<!-- - set memo visibility to `PRIVATE`, `PROTECTED`, or `PUBLIC` -->
- 将笔记的可见性设置为 `私有`、`工作区` 或者是 `公开`。
<!-- - add a checklist with `- [ ]` -->
- 使用 `- []` 添加一个备忘清单。
<!-- - upload a screenshot or document -->
- 上传一个截屏或文件。
<!-- - create tags inline with `#tagname` -->
- 使用 `#tagname` 创建一个行内标签。
<!-- - pin an important memo so it stays visible -->
- 将重要的笔记置顶，让它始终可见。

<!-- ## 5. Understand visibility -->
## 5. 可见性

<!-- Each memo uses one of three visibility levels: -->
任何笔记都有下列其一可见性：

<!-- - `PRIVATE`: only you can read it -->
- `私有`：只有你可以看到
<!-- - `PROTECTED`: authenticated users on the instance can read it -->
- `工作区`：当前实例上已验证的用户可以看到
<!-- - `PUBLIC`: anyone with access to the URL can read it -->
- `公开`：任何可以访问当前 URL 的用户都可以看到

<!-- For a private team or personal instance, disabling public memos is often the safest default. -->
对于一个私有的团队或个人的实例来说，禁用公开笔记是最安全的默认设置。

<!-- ## 6. Explore the core workflows -->
## 6. 浏览核心工作流

<!-- After the first memo, the next high-value workflows are: -->
发过第一条笔记之后，接下来比较重要的工作流是：

<!-- - [Writing Markdown](/docs/usage/writing-markdown) -->
- [编写 Markdown](/documents/memos/usage/writing-markdown/)
<!-- - [Tags](/docs/usage/tags) -->
- [标签](/documents/memos/usage/tags/)
<!-- - [Shortcuts](/docs/usage/shortcuts) -->
- [捷径](/documents/memos/usage/shortcuts/)
<!-- - [Sharing](/docs/usage/sharing) -->
- [分享](/documents/memos/usage/sharing/)
<!-- - [Attachments](/docs/usage/attachments) -->
- [附件](/documents/memos/usage/attachments/)

<!-- ## Keyboard shortcuts -->
## 快捷键

<!-- | Shortcut | Action |
| --- | --- |
| `Ctrl+Enter` / `Cmd+Enter` | Post current memo |
| `Escape` | Clear editor |
| `Ctrl+K` / `Cmd+K` | Focus search |
| `/` | Focus memo editor |
| `Ctrl+B` / `Cmd+B` | Bold text |
| `Ctrl+I` / `Cmd+I` | Italic text | -->
| 快捷键 | 动作 |
| --- | --- |
| `Ctrl+Enter` / `Cmd+Enter` | 发送笔记 |
| `Escape` | 清空编辑器 |
| `Ctrl+K` / `Cmd+K` | 聚焦到搜索 |
| `/` | 聚焦到编辑器 |
| `Ctrl+B` / `Cmd+B` | 粗体文本 |
| `Ctrl+I` / `Cmd+I` | 斜体文本 |

<!-- ## Common first-run issues -->
## 初次运行的常见问题

<!-- - If `http://localhost:5230` does not load, check `docker logs memos`. -->
- 如果 `http://localhost:5230` 没有成功加载，检查 `docker logs memos`。
<!-- - If the data directory is not writable, verify permissions on `~/.memos`. -->
- 如果数据目录不是可写的，检查 `~/.memos` 的权限。
<!-- - If you run behind a reverse proxy, set `MEMOS_INSTANCE_URL` to the public URL. -->
- 如果你运行在反向代理上，将 `MEMOS_INSTANCE_URL` 设置为公共 URL。
