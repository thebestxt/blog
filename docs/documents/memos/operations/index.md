---
title: 运维
description: 在生产环境中稳健运行 Memos 的指南
---

<script setup>
import Card from '../DocsCard.vue'
</script>

<!-- # Operations -->
# 运维

<!-- > Guidance for running Memos reliably in production. -->
> 在生产环境中稳健运行 Memos 的指南。

本节包含了 Memos 实例部署后的重要内容：架构、计划备份和性能优化。
<!-- This section covers the parts of Memos that matter once the instance is no longer just a quick local setup: architecture, backup planning, and performance behavior. -->

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <!-- <Card title="Architecture" href="/docs/operations/architecture" icon="Network"> -->
  <Card title="架构" href="./architecture" icon="Network">
    <!-- Understand the main layers and deployment shape of the application. -->
    了解 Memos 应用程序的主要层次结构和部署方式。
  </Card>
  <!-- <Card title="Backup & Restore" href="/docs/operations/backup-restore" icon="Database"> -->
  <Card title="备份和恢复" href="./backup-restore" icon="Database">
    <!-- Plan database and asset backups before you need them. -->
    在你真正需要之前，规划数据库和资产的备份。
  </Card>
  <!-- <Card title="Performance Tuning" href="/docs/operations/performance-tuning" icon="Activity"> -->
  <Card title="性能优化" href="./performance-tuning" icon="Activity">
    <!-- Tune the database, storage, and runtime only where it matters. -->
    优化数据库、存储和运行时环境的性能。
  </Card>
</div>
