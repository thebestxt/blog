---
title: 管理
description: 实例管理和用户管理
---

<script setup>
import Card from '../DocsCard.vue'
</script>

<!-- # Admin -->
# 管理

<!-- > Instance administration and user management. -->
> 实例管理和用户管理。

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; align-items: stretch;">
  <!-- <Card title="Instance Settings" href="/docs/admin/instance-settings" icon="Settings"> -->
  <Card title="实例管理" href="./instance-settings" icon="Settings">
    <!-- Configure instance-wide options. -->
    管理实例配置
  </Card>
  <!-- <Card title="Users & Roles" href="/docs/admin/users-roles" icon="Users"> -->
  <Card title="用户和角色" href="./users-roles" icon="Users">
    <!-- Manage users and permissions. -->
    管理用户和权限。
  </Card>
  <!-- <Card title="Tokens" href="/docs/admin/tokens" icon="Key"> -->
  <Card title="令牌" href="./tokens" icon="Key">
    <!-- Manage personal access tokens. -->
    管理个人通行令牌。
  </Card>
</div>