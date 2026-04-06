---
title: 安全
description: 针对 Memos 部署的安全加固实用指南
---

<!-- # Security -->
# 安全

<!-- > Practical guidance for hardening a Memos deployment. -->
> 针对 Memos 部署的安全加固实用指南

Memos is self-hosted by design. You control the infrastructure, storage, and access policies.

<!-- ## Token security model -->
## 令牌安全模型

<!-- Three token types handle authentication: -->
我们使用三种形式的令牌来进行认证：

<!-- | Token type | Lifetime | Storage | Notes |
| --- | --- | --- | --- |
| Access token (JWT) | 15 minutes | Client memory | Stateless; no DB query needed to verify |
| Refresh token (JWT) | 30 days | HTTP-only cookie | Stored in DB, revocable; `SameSite=Lax`, `Secure=true` in production |
| Personal access token | User-defined | SHA-256 hash in DB | Prefix `memos_pat_`; plain token shown only once at creation | -->

| 令牌类型 | 生命周期 | 存储方式 | 提示 |
| --- | --- | --- | --- |
| Access token (JWT) | 15 分钟 | 客户端的内存中 | 无状态；不需要查询数据库即可验证 |
| Refresh token (JWT) | 30 天 | 仅支持 HTTP cookie | 存储在数据库中，可撤销，生产环境中 `SameSite=Lax`、`Secure=true` |
| 个人通行令牌 | 用户自行选择 | 数据库中，SHA-256 哈希串 | 前缀 `memos_pat_`；令牌的原始值只会在创建时显示一次 |

<!-- The JWT secret is auto-generated as a UUID on first run and stored in the database. In demo mode, the fixed secret `usememos` is used — never deploy demo mode as production. -->
JWT 密钥有些类似 UUID，会在第一次运行时自动创建，并存储到数据库中。在 demo 模式下，密钥固定是 `usememos` —— 永远不要在生产环境中部署 demo 模式。

<!-- ## Core recommendations -->
## 核心建议

<!-- - set a public instance URL with `MEMOS_INSTANCE_URL` when running behind a reverse proxy -->
- 当部署在反向代理上时，将 `MEMOS_INSTANCE_URL` 设置为实例的 URL。
<!-- - disable user registration if your instance is private -->
- 如果你的实例是私有的，请禁用用户注册。
<!-- - disable public memo visibility if you do not want any public content -->
- 如果你不需要公开任何内容，请 `禁用公开备忘录`。
<!-- - use HTTPS in front of the instance -->
- 给你的实例配置 HTTPS。
<!-- - review who can create personal access tokens and who can publish public memos -->
- 复查谁可以创建个人通行令牌，谁可以发布公开笔记。

<!-- ## Session and auth hygiene -->
## 会话和认证卫生

<!-- - protect the host admin account carefully -->
- 谨慎保护管理员账号
<!-- - prefer SSO for team deployments when available -->
- 如果可以，团队实例请使用单点登录
<!-- - rotate credentials and tokens that are exposed or no longer needed -->
- 如果凭证和令牌已经泄露或不再使用，及时删除
<!-- - avoid leaving old PATs active indefinitely -->
- 避免让旧的个人通行令牌无限期保持激活状态
<!-- - never enable demo mode on a production instance (it uses a hardcoded JWT secret) -->
- 永远不要在生产环境中使用 demo 模式（demo 模式下写死了 JWT 密钥）

<!-- ## Reverse proxy requirements -->
## 使用反向代理时，有如下要求

<!-- Your proxy should: -->
你的代理需要：

<!-- - terminate TLS -->
- 终止 TLS。
<!-- - preserve `Host` and `X-Forwarded-*` headers -->
- 保留 `Host` 和 `X-Forwarded-*` 标头。
<!-- - expose the same public URL configured in `MEMOS_INSTANCE_URL` -->
- 暴露和 `MEMOS_INSTANCE_URL` 中配置的一样的公共 URL。

<!-- ## Attachment and sharing considerations -->
## 附件和分享需要考虑的事

<!-- Security is not only about login. Public memos may expose: -->
安全问题不只是针对登录，公共的笔记可能会暴露如下信息：

<!-- - memo body content -->
- 笔记内容
<!-- - attached files -->
- 附件文件
<!-- - links and references embedded in the memo -->
- 链接，以及笔记中的引用内容

<!-- Treat visibility and attachment review as part of your security model. -->
考量安全问题时，同样思考一下可见性问题和附件问题。

<!-- ## Backup and recovery -->
## 备份和恢复

<!-- Security is also about recoverability. Keep regular backups of: -->
安全问题同样涵盖可恢复性，常规备份需要包含：

<!-- - the database -->
- 数据库
<!-- - attachment storage when it is not stored in the database -->
- 附件文件如果没有存储在数据库中，备份文件存储
<!-- - deployment configuration needed to recreate the instance -->
- 创建实例时的部署配置
