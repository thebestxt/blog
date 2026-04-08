---
title: 开发
description: 给 Memos 提交贡献时的本地开发流程
---

<script setup>
import Card from '../DocsCard.vue'
</script>

<!-- # Development -->
# 开发

<!-- > Local development workflows for contributing to Memos. -->
> 给 Memos 提交贡献时的本地开发流程

<!-- This section is for contributors and maintainers working on the Memos codebase rather than just deploying the application. -->

本节主要面向参与 Memos 开发的贡献者和维护者。

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <!-- <Card title="Setup" href="/docs/development/setup" icon="Settings"> -->
  <Card title="安装" href="./setup" icon="Settings">
    <!-- Prepare your machine with the required languages and tools. -->
    准备你的本地环境
  </Card>
  <!-- <Card title="Building" href="/docs/development/building" icon="Code"> -->
  <Card title="构建" href="./building" icon="Code">
    <!-- Produce frontend and backend builds locally. -->
    在本地构建前端和后端
  </Card>
  <Card title="测试" href="./testing" icon="Activity">
  <!-- <Card title="Testing" href="/docs/development/testing" icon="Activity"> -->
    <!-- Run validation before shipping changes. -->
    在提交代码变更之前先进行验证
  </Card>
  <!-- <Card title="Contributing" href="/docs/development/contributing" icon="Github"> -->
  <Card title="贡献" href="./contributing" icon="Github">
    <!-- Work in a way that makes reviews and maintenance easier. -->
    如何在便于审核和维护的前提下进行工作
  </Card>
</div>