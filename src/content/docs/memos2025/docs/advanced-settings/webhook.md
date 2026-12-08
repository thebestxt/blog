---
title: '钩子'
slug: 'memos2025/docs/advanced-settings/webhook'
---

<!-- ---
title: Webhook
--- -->

**Webhooks** 让你可以订阅程序运行过程中发生的事件，并且当事件发生时，自动将数据传输到你的服务器。当 Memos 上发生某些事件时，Webhook 提供了一种可以将通知发送到外部服务器的方法。
<!-- **Webhooks** let you subscribe to events happening in a software system and automatically receive a delivery of data to your server whenever those events occur. Webhooks provide a way for notifications to be delivered to an external web server whenever certain events occur on Memos. -->

## 使用 Webhooks
<!-- ## Using Webhooks -->

Webhooks 用于分发与记录的**创建**、**更新**、**删除**相关的事件。
<!-- Webhooks are utilized to dispatch events related to memo **creation**, **update** and **deletion**. -->

![alt text](/uploads/documents/memos2025/docs/advanced-settings/webhook/image-3.png)

创建 webhook 时，你需要指定一个地址。当你订阅的事件发生时， Memos 将向指定的 URL 发送一个包含有关该事件的 JSON 数据的 HTTP POST 请求。如果你的服务器正在监听该 URL 上的请求，那么你的服务器将可以在收到 webhook 传输的数据后采取其它行动。
<!-- When you create a webhook, you should specify a URL. When an event that your webhook is subscribed to occurs, Memos will send an HTTP POST request with JSON data about the event to the URL that you specified. If your server is set up to listen for webhook deliveries at that URL, it can take action when it receives one. -->

Webhook 发送的数据包含有关记录及其相关资源和关系的信息，具体结构如下：
<!-- The data sent in the webhook includes information about the memo and its associated resources and relations. Its structure is as follows: -->
- `activityType`：一个字符串，表示当前的动作类型。可能的值如下：
<!-- - `activityType`: A string denoting the type of action taken on the memo. The possible values are: -->
  * `memos.memo.created`
  * `memos.memo.updated`
  * `memos.memo.deleted`
- `creatorId`：创建者 ID。
<!-- - `creatorId`: Identifier of the memo creator. -->
- `createTime`：webhook 负载创建的时间戳。
<!-- - `createTime`: Timestamp of when the webhook payload is created. -->
- `memo`：记录的详细信息，包含 ID 以及内容。如果你需要记录的更多信息，你可以通过 [Memos API](/documents/memos2025/api/)，使用记录 ID 来获取记录的详情。
<!-- - `memo`: Details about the memo, including its ID, content. If you need more information about the memo, you can use the memo ID to fetch the memo details from the [Memos API](https://memos.apidocumentation.com/reference#model/v1memo). -->
- `url`：Webhook 的 URL。
<!-- - `url`: The webhook URL. -->

一旦你的服务器配置好用于接受 webhook 请求，它将监听发送到的任何请求。

<!-- Once your server is configured to receive payloads, it will listen for any delivery that's sent to the endpoint you configured.  -->

> **注意**
>
> 为了确保你的服务器仅会处理由你的 Memos 发出的请求，同时确保该请求未被篡改，在处理 Memos webhook 请求之前，应该先验证 webhook 签名。
> <!-- To ensure that your server only processes webhook deliveries that were sent by your Memos install and to ensure that the delivery was not tampered with, you should validate the webhook signature before processing the delivery further. -->


## Memos API
[Memos API](https://memos.apidocumentation.com/reference#model/v1memo)
