---
title: '容器安装'
slug: 'memos2025/docs/install/container-install'
---

<!-- # Container Install -->

这篇文档提供了一个基础的使用 Docker 部署 Memos 的指引。
<!-- This document provides a basic guide on deploying Memos with Docker. -->

## 先决条件
<!-- ## Prerequisites -->
访问到一个安装了 Docker 的服务器。
<!-- Access to a server with Docker installed -->

## `Docker Run`

使用下面的命令来启动 Memos：
<!-- To set up Memos using docker run, execute the following one command to start Memos: -->

```sh
docker run -d \
  --init \
  --name memos \
  --publish 5230:5230 \
  --volume ~/.memos/:/var/opt/memos \
  neosmemo/memos:stable
```

这条命令会在后台启动 Memos，并暴露在端口 `5230` 上。数据将会存储在 `~/.memos/` 中，那是一个在你用户根目录下的隐藏目录。
<!-- This command will launch Memos in the background, exposing it on port 5230. Data will be stored in ~/.memos/, a hidden directory inside your user's home. -->


:::tip[提示]
Memos 提供了更高级的 [运行时配置](/documents/memos2025/docs/install/runtime-options/) 来定制服务器行为。
<!-- Memos supports advanced [runtime options](/documents/memos2025/docs/install/runtime-options/) to customize the server behavior. -->
:::



## `Docker Compose`

要使用 `docker compose` 来部署 Memos，使用如下配置来创建一个 `docker-compose.yml`：

<!-- To deploy Memos using `docker compose`, create a `docker-compose.yml` file with the following configuration: -->

```yml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    volumes:
      - ~/.memos/:/var/opt/memos
    ports:
      - 5230:5230
```

现在，执行 `docker compose up -d` 来初始化 Memos。也可以修改端口和数据目录，但是只能修改 `ports` 中的第一个端口，将其指定为其余端口号即可（例如：`8081:5230`）。第二个端口号是 Memos 在容器中监听的端口。同样地，也可以指定数据目录。`volumes` 中的第一个路径是宿主机上的目录，第二个是对应的容器内的目录。

<!-- Now, execute `docker compose up -d` to initiate Memos. While editing the port and data directory is possible, only modify the first port (e.g., `8081:5230`) to specify an alternative port. The second port designates the port Memos is listening on inside the container. The same principle applies to directory paths, where the first path represents the location on your host system, and the second path signifies the directory inside the container. -->

## Window 上的 Docker
<!-- ## Docker on Windows -->

如果你有足够的 RAM，你可以使用 [Docker Desktop](https://www.docker.com/products/docker-desktop/) 来运行 Memos。
<!-- As long as you have plenty of RAM, you can use [Docker Desktop](https://www.docker.com/products/docker-desktop/) to run Memos. -->

:::tip[重要提示]
<!-- :::tip Important -->
要在宿主机上直接存储数据，使用 `/c/Users/<username>/memos/` 或是一个 Windows 下的绝对路径。
<!-- To store the data directly on the host, use `/c/Users/<username>/memos/` or an absolute Windows path. -->
:::



## PowerShell 上的 Docker Run
<!-- ## Docker Run on PowerShell -->

```sh
docker run -d `
  --init `
  --name memos `
  --publish 5230:5230 `
  --volume $Env:USERPROFILE\memos:/var/opt/memos `
  neosmemo/memos:stable
```
