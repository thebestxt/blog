---
title: 部署
description: 在本地、服务器，以及生产环境上安装和运行 Memos。
---

<script setup>
import Card from '../DocsCard.vue'
</script>

<!-- # Deploy -->
# 部署

<!-- > Install and run Memos in local, server, and production environments. -->
> 在本地、服务器，以及生产环境上安装和运行 Memos。

<!-- Choose the deployment method that matches your environment and operational needs. -->
根据你的环境和运维需求，选择合适的部署方案：

<!-- In practice: -->

<!-- - use Docker for the fastest single-instance setup -->
- 速度最快，使用 Docker 进行单实例部署。
<!-- - use Docker Compose when you want repeatable config and easier upgrades -->
- 如果你想要重复配置和轻松升级，使用 Docker Compose。
<!-- - build from source when developing or customizing Memos -->
- 当进行开发或是对 Memos 进行定制，从源代码构建。
<!-- - use Kubernetes only when you already operate a cluster -->
- 当你有一个集群时，使用 K8s。
<!-- - put production traffic behind a reverse proxy and HTTPS -->
- 在配置 HTTPS 和反向代理之前，进行安全加固。

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <!-- <Card title="Binary" href="/docs/deploy/binary" icon="Download"> -->
  <Card title="二进制" href="./binary" icon="Download">
    <!-- Install and supervise Memos without Docker. -->
    无需 Docker 即可安装 Memos。
  </Card>
  <!-- <Card title="Docker" href="/docs/deploy/docker" icon="Box"> -->
  <Card title="Docker" href="./docker" icon="Box">
    <!-- Quick single-container setup. -->
    快速启动单实例。
  </Card>
  <Card title="Docker Compose" href="./docker-compose" icon="Box">
    <!-- A structured deployment for local or small production setups. -->
    针对本地或小型生产环境的结构化部署。
  </Card>
  <Card title="K8s" href="./kubernetes" icon="Cloud">
    <!-- Deploy Memos on a cluster with manifests and persistent storage. -->
    基于集群清单与持久化存储，实现 Memos 的容器编排部署。
  </Card>
  <!-- <Card title="Build From Source" href="/docs/deploy/development" icon="Cpu"> -->
  <Card title="从源代码构建" href="./development" icon="Cpu">
    <!-- Compile Memos yourself for custom builds and development workflows. -->
    为自定义构建版本或是开发来自行编译。
  </Card>
  <!-- <Card title="Reverse Proxy" href="/docs/deploy/reverse-proxy" icon="Shield"> -->
  <Card title="反向代理" href="./reverse-proxy" icon="Shield">
    <!-- Put Memos behind HTTPS. -->
    将 Memos 放到 HTTPS 上。
  </Card>
</div>

<!-- Binary installs are also supported and fit well when you already have host-level service management in place. -->
同样支持二进制安装，并且当你有服务器主机时，二进制安装更加适用。