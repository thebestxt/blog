---
title: K8s
description: 在 K8s 上部署 Memos，启用持久化存储和反向代理
---

# K8s

<!-- > Deploy Memos on Kubernetes with persistent storage and a reverse proxy. -->
> 在 K8s 上部署 Memos，启用持久化存储和反向代理

<!-- Use Kubernetes only if you already operate a cluster and want Memos to fit into your existing deployment model. For a single instance, Docker Compose is usually simpler. -->

仅当你已运行集群并希望 Memos 融入现有部署模型时才使用 K8s。对于单个实例，Docker Compose 通常更简单。

<!-- ## Core resources -->
## 核心资源

<!-- A typical deployment includes: -->
一个典型的部署通常包含：

<!-- - a `Deployment` for the Memos container
- a `Service` for cluster networking
- an `Ingress` or gateway for public access
- a `PersistentVolumeClaim` for data
- a `Secret` for sensitive values such as DSNs -->

- 用于 Memos 容器的 `Deployment`

- 用于集群网络的 `Service`

- 用于公共访问的 `Ingress` 或网关

- 用于存储数据的 `PersistentVolumeClaim`

- 用于存储敏感值（例如 DSN）的 `Secret`

<!-- ## SQLite vs external databases -->
## SQLite 对比外部数据库


<!-- SQLite works for a single replica and is the easiest option, but it ties you to one writable pod and one persistent volume. If you need stronger operational flexibility, use MySQL or PostgreSQL and keep only local assets in persistent storage. -->

SQLite 适用于单副本，并且是单副本最简单的选择，但它限制你只能使用一个可写 Pod 和一个持久卷。如果需要更强的操作灵活性，请使用 MySQL 或 PostgreSQL，并将本地资产保存在持久存储中。

<!-- ## Recommended shape -->
## 推荐用法

<!-- - one Memos replica when using SQLite
- a persistent volume mounted at `/var/opt/memos`
- `MEMOS_INSTANCE_URL` set to the public URL
- TLS termination at the ingress layer
- standard forwarded headers preserved -->

- 使用 SQLite 时，仅保留一个 Memos 副本

- 持久卷挂载在 `/var/opt/memos`

- 将 `MEMOS_INSTANCE_URL` 设置为公共 URL

- 在入口层进行 TLS 终止

- 保留标准转发标头

<!-- ## Practical guidance -->
## 实用指南

<!-- - prefer external MySQL or PostgreSQL before attempting multi-replica patterns
- back up both the database and local asset storage if assets are not stored in the database
- start with conservative resource requests and tune based on real usage
- keep public access behind HTTPS -->

- 优先考虑使用外部 MySQL 或 PostgreSQL 数据库，避免尝试多副本模式。

- 如果资产未存储在数据库中，请备份数据库和本地资产存储。

- 开始时使用保守的资源请求，并根据实际使用情况进行调整。

- 确保公共访问使用 HTTPS。

<!-- ## When Kubernetes is worth it -->

## 何时值得使用 K8s

<!-- - Memos must fit into an existing platform standard
- you already rely on ingress, secrets, and persistent volume workflows
- you want deployment automation aligned with the rest of your cluster workloads -->

- Memos 必须符合现有的平台标准

- 您已经依赖于 Ingress、Secret 和持久卷工作流

- 您希望部署自动化与集群中其他工作负载保持一致