---
title: 存储
description: 配置附件存储以使用数据库、本地文件、或者是 S3 兼容的对象存储服务。
---

# 存储

<!-- > Configure attachment storage in the database, local filesystem, or S3-compatible object storage. -->
> 配置附件存储以使用数据库、本地文件、或者是 S3 兼容的对象存储服务。

<!-- Memos supports three storage backends for attachments: -->
Memos 的附件支持三种存储后端存储方式：

<!-- - database storage -->
- 数据库存储
<!-- - local filesystem storage -->
- 本地文件系统
<!-- - S3-compatible object storage -->
- S3 兼容的对象存储

<!-- Storage is usually configured at the instance level rather than purely through startup flags. -->
存储通常是在实例级配置，而不是仅通过启动标记进行配置。

<!-- ## Database storage -->
## 数据库存储

<!-- Database-backed attachments are the default. -->
默认使用数据库后端存储附件。

<!-- Pros: -->
优点：

<!-- - simplest backup story -->
- 最简单的备份方式
<!-- - no extra object store or directory layout to manage -->
- 不需要管理额外的存储或目录层级
<!-- - good default for smaller deployments -->
- 对于一些小的部署来说，是很好的默认选项

<!-- Tradeoffs: -->
权衡和取舍：

<!-- - larger database size -->
- 更大的数据库尺寸
<!-- - heavier database backups -->
- 更重的数据库备份
<!-- - less attractive for media-heavy instances -->
- 对于媒体密集型的场景来说，可用性不大

<!-- ## Local filesystem storage -->
## 本地文件系统存储

<!-- Use local storage when: -->
如下情景可以使用本地文件存储：

<!-- - you want attachments outside the database -->
- 你希望附件存在于数据库之外
<!-- - you control the host or persistent volume -->
- 你有主机或持久卷的控制权限
<!-- - you do not need cloud object storage -->
- 你不需要云存储

<!-- This is common for Docker or Kubernetes setups with a persistent volume. -->
文件存储多见于采用持久卷的 Docker 或 K8s 中。

<!-- ## S3-compatible storage -->
## S3 兼容存储

<!-- Use S3-compatible storage when: -->
在如下情景中可以使用 S3 兼容存储：

<!-- - you already operate object storage -->
- 你有对象存储的操作权
<!-- - you want asset storage independent from the app host -->
- 你希望资产存储在和应用不同的主机上
<!-- - you expect many uploads or larger files -->
- 你预计会上传很多或很大的文件
<!-- - you want storage behavior that is easier to scale operationally -->
- 你希望使用一种更便于运维扩展的存储能力

<!-- ## Operational reminders -->
## 操作提示

<!-- - set an upload limit appropriate for your environment -->
- 针对你的环境设置上传限制。
<!-- - if you use local storage, back up the asset directory -->
- 如果你使用本地文件存储，记得备份资产目录。
<!-- - if you use S3 storage, verify credentials, bucket policy, and public/private access expectations -->
- 如果你使用 S3 存储，要校验凭证、存储桶的策略，以及访问权限。
<!-- - remember that visibility rules still matter when files are attached to public memos -->
- 即使文件附加到公共笔记上，可见性规则仍然适用。

<!-- ## File path templates -->
## 文件路径模板

<!-- For local filesystem storage, path templates are useful for organization. Timestamp-based naming is a common pattern because it avoids collisions and keeps uploaded files roughly ordered. -->

对于本地文件存储，文件路径模板对于组织文件非常有用。通常会使用基于时间戳的命名，因为可以避免文件名冲突，并且可以让大文件上传井然有序。
