---
slug: 'memos/docs'
title: '文档导航'
---

> 安装、配置和 Memos 的使用指南

Memos 是一个自主托管的笔记和知识库系统，围绕 Markdown 纯文本、灵活的权限控制、轻量级部署设计。从快速入门开始，然后深入部署和配置，以及日常的工作流。

## 最多关注

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  
  <a class="doc-card" href="/documents/memos/getting-started/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-video-play"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">5 分钟部署</span><span class="doc-card__desc">从最快的方式开始，运行一个 Memos 实例。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/deploy/docker/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-box"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">Docker 部署</span><span class="doc-card__desc">使用最简单的已准备好的容器配置来运行 Memos。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  <a class="doc-card" href="/documents/memos/deploy/docker-compose/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-box"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">Docker Compose</span><span class="doc-card__desc">使用现成的 Compose 文件进行重复的部署。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/deploy/reverse-proxy/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-lock"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">反向代理</span><span class="doc-card__desc">将 Memos 部署到可公共访问的域名上。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/configuration/security/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-lock"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">安全配置</span><span class="doc-card__desc">锁定身份验证、公共访问和默认的部署配置。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/operations/backup-restore/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-coin"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">备份和恢复</span><span class="doc-card__desc">清晰明了的恢复路径，在你需要恢复数据之前就保护好你的数据。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="https://usememos.com/docs/api/latest"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-monitor"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">API 引用</span><span class="doc-card__desc">浏览 REST 和 gRPC API。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <div class="doc-card"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-link"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">钩子</span><span class="doc-card__desc">事件驱动的工作流，利于 Memos 和其它的组件进行连接。</span></span></div>
</div>

## 浏览全部文档

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  
  <a class="doc-card" href="/documents/memos/getting-started/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-video-play"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">开始</span><span class="doc-card__desc">快速部署 Memos，编写第一篇笔记。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/deploy/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-box"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">部署</span><span class="doc-card__desc">用 Docker、Compose、源代码构建或 K8s 来运行 Memos。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/configuration/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-setting"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">配置</span><span class="doc-card__desc">配置运行时标记、数据库、存储、认证和安全设置。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/usage/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-document"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">使用</span><span class="doc-card__desc">使用 Markdown 写笔记，使用标签来组织笔记，使用捷径来提升效率。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/operations/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-share"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">运维</span><span class="doc-card__desc">计划备份，了解架构，并优化生产性能。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/development/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-cpu"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">开发</span><span class="doc-card__desc">准备本地环境，构建 Memos，测试变动，提交贡献。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/integrations/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-connection"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">集成</span><span class="doc-card__desc">RSS、钩子、社区工具。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/admin/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-lock"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">管理</span><span class="doc-card__desc">实例配置和用户管理。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="/documents/memos/troubleshooting/"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-question-filled"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">故障排查</span><span class="doc-card__desc">公共事项和修复方式。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  <a class="doc-card" href="https://usememos.com/docs/api/latest"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-monitor"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">API</span><span class="doc-card__desc">REST 和 gRPC API 引用。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
</div>
