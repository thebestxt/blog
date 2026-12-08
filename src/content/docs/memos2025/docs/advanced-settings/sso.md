---
title: '单点登录 SSO'
slug: 'memos2025/docs/advanced-settings/sso'
---

<!-- ---
title: Single Sign-On(SSO)
--- -->

**单点登录（Single Sign-On，SSO）** 是一种会话和用户身份认证服务，允许用户使用一组登录凭证（如用户名和密码）访问多个应用程序。该服务针对最终用户被授予权限的所有应用程序对其进行身份验证，并且当用户在同一会话期间切换应用程序时，无需进一步提示。

<!-- **Single Sign-On(SSO)** is a session and user authentication service that permits a user to use one set of login credentials (e.g., name and password) to access multiple applications. The service authenticates the end user for all the applications the user has been given rights to and eliminates further prompts when the user switches applications during the same session. -->

Memos 支持基于 OAuth 2.0 标准的 SSO 集成。

<!-- Memos supports SSO integration with OAuth 2.0 standard. -->

## 创建一个 SSO 提供者
<!-- ## Create a new SSO provider -->

管理员用户权限可以在 设置 > SSO 中创建一个 SSO 提供者。
<!-- As an admin, you can create a new SSO provider in Settings > SSO. -->

查看更多：
<!-- Learn more details with: -->

- [配置 Authentik 用于身份认证](https://www.usememos.com/docs/advanced-settings/authentik)
- [配置 Keycloak 用于身份认证](https://www.usememos.com/docs/advanced-settings/keycloak)
- [配置 Authelia 用于身份认证](https://www.usememos.com/docs/advanced-settings/authelia) 
- [配置 Microsoft Entra ID (Azure AD) 用于身份认证](https://www.usememos.com/docs/advanced-settings/entraid)
