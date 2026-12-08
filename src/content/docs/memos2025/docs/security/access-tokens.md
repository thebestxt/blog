---
title: '访问令牌'
slug: 'memos2025/docs/security/access-tokens'
---

<!-- ---
title: Access Tokens
--- -->

令牌用于一些基于令牌的身份验证系统，通过令牌的方式允许应用程序访问 API。你可以在设置页面中查看和管理你的令牌。

<!-- Access tokens are used in token-based authentication to allow an application to access an API. You can view and manage your access tokens in the settings page. -->

![alt text](/uploads/documents/memos2025/docs/security/access-tokens/image.png)

## 生成一个访问令牌
<!-- ## Generate an access token -->

前往设置页，点击 “创建” 按钮以创建一个访问令牌。
<!-- Go to the settings page and click on the "Create" button to create an access token. -->

- **描述**: 对令牌的描述。
<!-- - **Description**: A description of the access token. -->
- **过期时间**: 访问令牌的过期时间。
<!-- - **Expiration**: The expiration date of the access token. -->

![alt text](/uploads/documents/memos2025/docs/security/access-tokens/image-1.png)

## 使用访问令牌调用接口
<!-- ## Call the API with an access token -->

要使用访问令牌调用接口，你需要在你的请求中添加 `Authorization` 头。
<!-- To call the API with an access token, you need to add the `Authorization` header to your request. -->

```
GET /api/v1/memos
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

一个使用 `curl` 的例子：
<!-- For example with `curl`: -->

```shell
curl https://demo.usememos.com/api/v1/memos \
   -H "Accept: application/json" \
   -H "Authorization: Bearer {YOUR_ACCESS_TOKEN}"
```
