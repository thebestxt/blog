---
title: Documentation
description: Practical guides for installing, configuring, and using Memos.
---

<script setup>
import Card from './DocsCard.vue'
</script>

<!-- # Documentation -->
# 文档导航

<!-- > Practical guides for installing, configuring, and using Memos. -->
> 安装、配置和 Memos 的使用指南

<!-- Memos is a self-hosted note-taking and knowledge base system built around plain-text Markdown, flexible visibility controls, and lightweight deployment. Start with the quickstart, then move into deployment, configuration, and daily workflows. -->

Memos 是一个自主托管的笔记和知识库系统，围绕 Markdown 纯文本、灵活的权限控制、轻量级部署设计。从快速入门开始，然后深入部署和配置，以及日常的工作流。

<!-- ## Popular Paths -->
## 最多关注

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <!-- <Card title="Install in 5 Minutes" href="/docs/getting-started" icon="VideoPlay"> -->
  <Card title="5 分钟部署" href="./getting-started" icon="VideoPlay">
    <!-- Start with the fastest path to a running Memos instance. -->
    从最快的方式开始，运行一个 Memos 实例。
  </Card>
  <!-- <Card title="Docker Deploy" href="/docs/deploy/docker" icon="Box"> -->
  <Card title="Docker 部署" href="./deploy/docker" icon="Box">
    <!-- Run Memos with the shortest production-ready container setup. -->
    使用最简单的已准备好的容器配置来运行 Memos。
  </Card>
  <Card title="Docker Compose" href=".deploy/docker-compose" icon="Box">
    <!-- Use a checked-in Compose file for repeatable self-hosted deployments. -->
    使用现成的 Compose 文件进行重复的部署。
  </Card>
  <!-- <Card title="Reverse Proxy" href="/docs/deploy/reverse-proxy" icon="Lock"> -->
  <Card title="反向代理" href="./deploy/reverse-proxy" icon="Lock">
    <!-- Put Memos behind your public domain with TLS and proxy headers. -->
    将 Memos 部署到可公共访问的域名上。
  </Card>
  <!-- <Card title="Security Setup" href="/docs/configuration/security" icon="Lock"> -->
  <Card title="安全配置" href="./configuration/security" icon="Lock">
    <!-- Lock down authentication, public access, and deployment defaults. -->
    锁定身份验证、公共访问和默认的部署配置。
  </Card>
  <!-- <Card title="Backup & Restore" href="/docs/operations/backup-restore" icon="Coin"> -->
  <Card title="备份和恢复" href="./operations/backup-restore" icon="Coin">
    <!-- Protect your notes with a clear recovery path before you need it. -->
    清晰明了的恢复路径，在你需要恢复数据之前就保护好你的数据。
  </Card>
  <!-- <Card title="API Reference" href="/docs/api" icon="Monitor"> -->
  <Card title="API 引用" href="https://usememos.com/docs/api/latest" icon="Monitor">
    <!-- Explore the REST and gRPC APIs for automation and integrations. -->
    浏览 REST 和 gRPC API。
  </Card>
  <!-- <Card title="Webhooks" href="/docs/integrations/webhooks" icon="Link"> -->
  <Card title="钩子" href="/docs/integrations/webhooks" icon="Link">
    <!-- Connect Memos to the rest of your stack with event-driven workflows. -->
    事件驱动的工作流，利于 Memos 和其它的组件进行连接。
  </Card>
</div>

<!-- ## Browse All Docs -->
## 浏览全部文档

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <!-- <Card title="Getting Started" href="/docs/getting-started" icon="VideoPlay"> -->
  <Card title="开始" href="./getting-started" icon="VideoPlay">
    <!-- Deploy Memos quickly and create your first memo. -->
    快速部署 Memos，编写第一篇笔记。
  </Card>
  <!-- <Card title="Deploy" href="/docs/deploy" icon="Box"> -->
  <Card title="部署" href="./deploy/" icon="Box">
    <!-- Run Memos with Docker, Compose, source builds, or Kubernetes. -->
    用 Docker、Compose、源代码构建或 K8s 来运行 Memos。
  </Card>
  <!-- <Card title="Configuration" href="/docs/configuration" icon="Setting"> -->
  <Card title="配置" href="./configuration/" icon="Setting">
    <!-- Configure runtime flags, database, storage, authentication, and security. -->
    配置运行时标记、数据库、存储、认证和安全设置。
  </Card>
  <!-- <Card title="Usage" href="/docs/usage" icon="Document"> -->
  <Card title="使用" href="./usage/" icon="Document">
    <!-- Write memos in Markdown, organize with tags, and work faster with shortcuts. -->
    使用 Markdown 写笔记，使用标签来组织笔记，使用捷径来提升效率。
  </Card>
  <!-- <Card title="Operations" href="/docs/operations" icon="Share"> -->
  <Card title="运维" href="./operations/" icon="Share">
    <!-- Plan backups, understand architecture, and tune production performance. -->
    计划备份，了解架构，并优化生产性能。
  </Card>
  <!-- <Card title="Development" href="/docs/development" icon="Cpu"> -->
  <Card title="开发" href="./development/" icon="Cpu">
    <!-- Set up a local environment, build Memos, test changes, and contribute. -->
    准备本地环境，构建 Memos，测试变动，提交贡献。
  </Card>
  <!-- <Card title="Integrations" href="/docs/integrations" icon="Extension"> -->
  <Card title="集成" href="./integrations/" icon="Extension">
    <!-- RSS, webhooks, and community tools. -->
    RSS、钩子、社区工具。
  </Card>
  <!-- <Card title="Admin" href="/docs/admin" icon="Lock"> -->
  <Card title="管理" href="./admin/" icon="Lock">
    <!-- Instance settings and user management. -->
    实例配置和用户管理。
  </Card>
  <!-- <Card title="Troubleshooting" href="/docs/troubleshooting" icon="QuestionFilled"> -->
  <Card title="故障排查" href="./troubleshooting/" icon="QuestionFilled">
    <!-- Common issues and fixes. -->
    公共事项和修复方式。
  </Card>
  <Card title="API" href="https://usememos.com/docs/api/latest" icon="Monitor">
    <!-- REST and gRPC API reference. -->
    REST 和 gRPC API 引用。
  </Card>
</div>