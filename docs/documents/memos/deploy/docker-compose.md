---
title: Docker Compose
description: 使用 Docker Compose 部署 Memos，实现可重复的本地或小型生产环境配置。
---

# Docker Compose

<!-- > Deploy Memos with Docker Compose for repeatable local or small production setups. -->
> 使用 Docker Compose 部署 Memos，实现可重复的本地或小型生产环境配置。


<!-- Docker Compose is a good default when you want a checked-in deployment file, predictable restarts, and easier upgrades than a one-off `docker run` command. -->

如果你追求配置的文件化管理、容器的可预期重启，以及比单次指令更平滑的平滑升级，Docker Compose 是一个很好的默认选项。

<!-- ## Basic setup -->
## 基本设置

```yaml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    restart: unless-stopped
    ports:
      - "5230:5230"
    volumes:
      - ./data:/var/opt/memos
    environment:
      MEMOS_PORT: 5230
      MEMOS_DRIVER: sqlite
      MEMOS_INSTANCE_URL: https://memos.example.com
```

<!-- Run it with: -->
使用如下命令运行：

```bash
docker compose up -d
```

<!-- ## Why Compose is often better than raw Docker -->
## 为什么 Compose 通常比普通 Docker 更好用？

<!-- - declarative configuration you can review in git -->
- 声明式的配置，你可以在 git 中复查
<!-- - easier upgrades and restarts -->
- 简易的升级和重启方式
<!-- - cleaner environment variable management -->
- 简洁明了的环境变量管理
<!-- - straightforward volume and network definitions -->
- 直截了当的卷和网络定义

<!-- ## Common operational commands -->
## 通用的操作命令

```bash
docker compose logs -f
docker compose down
docker compose pull
docker compose up -d
```

<!-- ## Production notes -->
## 生产环境提示

<!-- - keep your data directory on persistent storage -->
- 保持你的数据目录在持久化的存储上
<!-- - place Memos behind a reverse proxy for HTTPS -->
- 将 Memos 放在一个有 HTTPS 的反向代理上
<!-- - set `MEMOS_INSTANCE_URL` to the public URL -->
- 将 `MEMOS_INSTANCE_URL` 设置为公共 URL
<!-- - back up both the database and any local assets if you do not use database-backed attachment storage -->
- 如果你不再使用基于数据库的附件存储，记得备份数据库和本地资产

<!-- ## When to add more services -->
## 何时增配服务

<!-- Compose becomes more useful when you also want: -->
当你对下列功能有需求的时候，Compose 将显得更加有用：

<!-- - a reverse proxy container -->
- 一个反向代理容器
<!-- - a dedicated MySQL or PostgreSQL container for local evaluation -->
- 用于本地评估的专用 MySQL 或 PostgreSQL 容器
<!-- - explicit secret and environment file handling -->
- 显式密钥和环境文件处理
