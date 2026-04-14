---
title: 集成
description: RSS 源、钩子、以及社区集成
---

<script setup>
import Card from '../DocsCard.vue'
</script>

<!-- # Integrations -->
# 集成

<!-- > RSS feeds, webhooks, and community integrations. -->
> RSS 源、钩子、以及社区集成

<!-- Memos includes a small set of built-in integrations and supports community projects. -->
Memos 内置一些集成，并且支持社区集成。

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; align-items: stretch;">
  <Card title="RSS" href="./rss" icon="Rss">
    <!-- Built-in RSS feeds for public memos. -->
    为公共笔记提供内置的 RSS 源
  </Card>
  <!-- <Card title="Webhooks" href="/docs/integrations/webhooks" icon="Link"> -->
  <Card title="钩子" href="./webhooks" icon="Link">
    <!-- Receive events when memos change. -->
    当笔记变动时触发事件。
  </Card>
  <!-- <Card title="Telegram Bot" href="/docs/integrations/telegram-bot" icon="MessageCircle"> -->
  <Card title="Telegram 机器人" href="./telegram-bot" icon="MessageCircle">
    <!-- Community integration for Telegram. -->
    Telegram 的社区集成
  </Card>
</div>