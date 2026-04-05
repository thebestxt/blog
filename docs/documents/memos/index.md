---
layout: home
# navbar: false
# footer: false
title: Memos 中文文档

hero:
  # name: "Capture freely.\nOwn completely"
  name: "俯拾即是，尽归己有"
  # tagline: A private timeline for your thoughts. <br/>Self-hosted, Markdown-native, <br/>and built to stay out of your way..
  tagline: 一个为了记录想法而生的私人时间线。<br/>自主部署，Markdown 原生支持，<br/>以及随心所欲的设计思想。
  actions:
    - theme: brand
      text: 开始
      link: /documents/memos/getting-started
    - theme: alt
      text: Memos 官网
      link: https://www.usememos.com/
    - theme: alt
      text: Github
      link: https://github.com/usememos/memos
    - theme: alt
      text: 在线体验
      link: https://demo.usememos.com/
---

<script setup>
import { ElButton } from 'element-plus'

const handleJump = (url, newPage = false) => {
  if (newPage) {
    window.open(url)
  } else {
    window.location.href = url
  }
}
</script>
<!-- ## Why Memos? -->
## 为什么 Memos？

<!-- A focused tool for quick capture, plain-text notes, and long-term control over your own data. -->
Memos 是一款专注于捕获思想的、支持纯文本笔记的工具，并且你的数据都在你的掌控之下。

<!-- # Total Data Ownership -->
+ 完整的数据掌控权

<!-- Your notes live on your server, in your database, in plain Markdown. Zero telemetry, zero tracking. -->
你的笔记存在于你的服务器和数据库中，以纯 Markdown 格式存储。不存在任何数据收集和跟踪行为。

<!-- + Instant Capture -->
+ 及时捕捉
<!-- Open Memos, type, done. No folder navigation, no template selection. Capture first, organize later. -->
打开 Memos，输入内容，完成！没有目录导航，不需要选择任何模板。第一时间捕捉想法，然后再考虑整理。

<!-- + Markdown-Native -->
+ 原生 Markdown 支持
<!-- Write in plain text that lasts. No proprietary formats, no vendor lock-in. Back up with a single file copy. -->
使用纯文本格式，不使用任何专有格式，避免被任何厂商锁定内容。并且仅备份一个文件副本。

<!-- + Runs Anywhere -->
+ 随处运行

<!-- From a Raspberry Pi to your own cloud. A ~20MB Docker image, one command to deploy, running in under 5 minutes. -->
无论是树莓派还是你的服务器，只有一个约 20MB 的镜像，一键部署，5 分钟之内就能运行起来。

<!-- + Open Source, MIT Licensed -->
+ 开源，MIT 协议
<!-- The code is yours as much as the notes are. 57K+ stars, 370+ contributors, built in the open. -->
像你的笔记一样，代码也是你的。57K+ 的 Github Stars，370+ 贡献者，开放共建。

<!-- + Free, Forever -->
+ 永远免费

<!-- Every feature. Every update. No paywalls, no tiers, no surprise fees. Self-hosting means no costs to pass on. -->
每一项功能，每一次更新，无任何付费门槛，没有等级划分，没有隐形费用。私有部署（Self-hosting）则意味着 0 成本迁移。

<!-- ## Who Uses Memos? -->
## 谁在用 Memos?

<!-- Developers, writers, self-hosters, and anyone who wants a faster way to save a thought. -->
开发者、作家、网站站长，以及一切想要快速记录想法的人。

[查看全部的使用案例](https://usememos.com/use-cases)
<!-- [Explore All Use Cases](https://usememos.com/use-cases) -->

<!-- ## Built Together, in the Open -->
## 共建，正在开放中

<!-- Community-driven from day one. Every contributor shapes what Memos becomes. -->
从创建的第一天起即为社区驱动，没以为贡献者都参与并塑造了 Memos。

+ 57K+ Github Stars

+ 370+ 贡献者

+ 8.5M+ Docker Pulls

+ 80+ Releases

<!-- ## One Command. Running in Minutes. -->
## 总览

> 一条命令，分分钟运行

<!-- A single Docker command gets you from zero to capturing thoughts. -->
一条 Docker 命令就可以从 0 到 1，立即开始记录！

```sh
docker run -d --name memos \
  -p 5230:5230 \
  -v ~/.memos/:/var/opt/memos \
  neosmemo/memos:stable
```

[查看全部开发选项 →](./getting-started)

<!-- ## Supported by people who want Memos to last. -->
## 社区

如果希望 Memos 长久存在，期待你的支持。

<!-- [View all sponsors and backers →]() -->
[查看全部赞助者和协助者 →](https://usememos.com/sponsors)

<!-- A small group of sponsors helps keep the project shipping, documented, and available to everyone. -->
得益于赞助者们的帮助，让 Memos 存续到今天，并对所有人可用。

<!-- ## Scratchpad -->
## 草稿本

<!-- Type. Save. Done. -->
输入、保存、完成！

<!-- A browser-based scratchpad for when you just need to write something down. It stores locally and can sync to Memos when you are ready. -->
一个基于浏览器的草稿本，你可以随处记录。它会帮你暂时存储到本地，在合适的时候同步至 Memos。

[前往 Scratchpad →](https://usememos.com/scratchpad)

<!-- ## Your Thoughts. Your Server. Your Rules. -->
## 你的想法，你的服务器，你的规则

<!-- Deploy Memos in minutes. Capture thoughts in Markdown, on infrastructure you control. -->
分分钟部署 Memos，使用 Markdown 记录想法，随心所欲，随你掌控。

<ElButton type="primary" round @click="handleJump('./getting-started')">开始</ElButton>
<ElButton type="primary" round @click="handleJump('https://github.com/usememos/memos', true)">Github</ElButton>