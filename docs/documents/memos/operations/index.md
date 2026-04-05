---
title: Operations
description: Guidance for running Memos reliably in production.
---

<script setup>
import Card from '../DocsCard.vue'
</script>

# Operations

> Guidance for running Memos reliably in production.

This section covers the parts of Memos that matter once the instance is no longer just a quick local setup: architecture, backup planning, and performance behavior.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  <Card title="Architecture" href="/docs/operations/architecture" icon="Network">
    Understand the main layers and deployment shape of the application.
  </Card>
  <Card title="Backup & Restore" href="/docs/operations/backup-restore" icon="Database">
    Plan database and asset backups before you need them.
  </Card>
  <Card title="Performance Tuning" href="/docs/operations/performance-tuning" icon="Activity">
    Tune the database, storage, and runtime only where it matters.
  </Card>
</div>
