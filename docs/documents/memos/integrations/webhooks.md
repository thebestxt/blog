---
title: 钩子
description: 当创建笔记、更新笔记或删除笔记时，接收事件回调
---

<!-- # Webhooks -->
# 钩子

<!-- > Receive events when memos are created, updated, or deleted. -->
> 当创建笔记、更新笔记或删除笔记时，接收事件回调

<!-- Memos can send webhooks when memos change. Webhooks are configured per user in the Settings page. -->
当笔记发生变化时，Memos 可以发送钩子事件。钩子是每个用户在设置页自行配置的。

<!-- ## Events -->
## 事件

<!-- Webhooks are dispatched on: -->
钩子事件会在下列场景分发：

<!-- - Memo created -->
- 创建笔记
<!-- - Memo updated -->
- 更新笔记
<!-- - Memo deleted -->
- 删除笔记

<!-- ## Payload -->
## 载荷

<!-- Memos sends a JSON payload with the event type and memo data. The exact schema is versioned with the API. -->
Memos 会发送带有事件类型和笔记数据的 JSON 格式数据。具体的数据格式在 API 中进行版本控制。

<!-- Refer to the [API reference](/docs/api) for the current webhook-related endpoints. -->
参考 [API 参考信息](https://usememos.com/docs/api/latest)，查看钩子相关的信息。
