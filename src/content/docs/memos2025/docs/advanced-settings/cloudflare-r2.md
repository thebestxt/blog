---
title: '配置 Cloudflare R2 Storage'
slug: 'memos2025/docs/advanced-settings/cloudflare-r2'
---

<!-- ---
title: Configuring Cloudflare R2 Storage
--- -->

Cloudflare R2 Storage 是一个可靠且安全的存储解决方案，可以与 Memos 集成，提供文件的存取能力。在这篇文档中，我们将引导你在 Memos 中完成 Cloudflare R2 Storage 的配置。
<!-- Cloudflare R2 Storage is a reliable and secure storage solution that can be integrated with Memos to store and fetch files. In this guide, we will walk you through the steps to configure Cloudflare R2 Storage in Memos. -->

## 步骤1：创建 Cloudflare 账号
<!-- ## Step 1: Create a Cloudflare Account -->

如果你没有账号，你需要创建一个 Cloudflare 账号。你可以访问 [Cloudflare 官网](https://www.cloudflare.com/)，点击 “注册 Sign UP” 按钮。跟随指引创建你的账号。
<!-- If you don't have one already, you will need to create a Cloudflare account. You can do this by visiting [Cloudflare's website](https://www.cloudflare.com/) and clicking on the "Sign Up" button. Follow the instructions to create your account. -->

## 步骤2：创建 R2 Storage 存储桶
<!-- ## Step 2: Create an R2 Storage Bucket -->

在你注册了 Cloudflare 账号后，你需要创建一个 R2 Storage 存储桶。跟随如下步骤：
<!-- After you have created your Cloudflare account, you will need to create an R2 Storage bucket. To do this, follow these steps: -->

1. 登录你的 Cloudflare 账号。
<!-- 1. Log in to your Cloudflare account. -->
2. 前往 “R2 Storage” 部分。
<!-- 2. Go to the "R2 Storage" section. -->
3. 点击 “创建存储桶 Create Bucket” 按钮。
<!-- 3. Click on the "Create Bucket" button. -->
4. 输入你的存储桶名称。
<!-- 4. Give your bucket a name. -->
5. 选择适当的对象生命周期规则（推荐“上传后中止（Abort uploads after）”字段设置为 1 天）。
<!-- 5. Choose the appropriate object lifecycle rules (recommended: reduce the value of "Abort uploads after" field to 1 day.) -->
6. 点击 “创建存储桶” 按钮。
<!-- 6. Click on the "Create Bucket" button. -->

## 步骤3：获得你的 R2 凭证
<!-- ## Step 3: Obtain Your R2 Credentials -->

要集成 Cloudflare R2 Storage 到 Memos 中，你需要获取你的 R2 凭证。跟随如下步骤：
<!-- To integrate Cloudflare R2 Storage with Memos, you will need to obtain your R2 credentials. To do this, follow these steps: -->

1. 登录你的 Cloudflare 账号。
<!-- 1. Log in to your Cloudflare account. -->
2. 展开左侧的 “R2” 二级菜单。
<!-- 2. Expand the "R2" submenu from the left bar. -->
3. 选择 “概述”。
<!-- 3. Select "Overview". -->
4. 点击屏幕右侧部分的 “管理 R2 API 令牌”。
<!-- 4. Click on "Manage R2 API Tokens" on the right part of the screen. -->
5. 点击 “创建 API 令牌” 按钮。
<!-- 5. Click on the "Create API token" button. -->
6. 输入令牌名（例如：MEMOS Token）。
<!-- 6. Choose a Token name (es. MEMOS Token). -->
7. 选择 “管理员读写” 权限。
<!-- 7. Choose the "Admin Read & Write" permission. -->
8. 可选：使用“客户端 IP 地址过滤”来限制 IP 访问限制。
<!-- 8. Optional: limit the IP adrress access range using the "Client IP Address Filtering". -->
9. 点击页面底部 “创建 API 令牌”。
<!-- 9. Click on "Create API token" at the bottom of the page. -->
10. 复制你的 **Access Key ID** 和 **Secret Access Key**。
<!-- 10. Copy your **Access Key ID** and **Secret Access Key**. -->
11. 复制你的 **Endpoint**。
<!-- 11. Copy your **Endpoint**. -->
12. 你录一下你的存储桶的 **Region**（通常是 EU 或自动）。
<!-- 12. Take note of the **Region** of your bucket (usually either EU or auto). -->

## 步骤4：配置 Memos
<!-- ## Step 4: Configure Memos -->

现在你有了 Cloudflare R2 Storage 的存储桶和凭证，你可以配置 Memos 使用 Cloudflare R2 Storage 了。跟随如下步骤：
<!-- Now that you have your Cloudflare R2 Storage bucket and credentials, you can configure Memos to use Cloudflare R2 Storage. To do this, follow these steps: -->

1. 登录你的 Memos 账号。
<!-- 1. Log in to your Memos account. -->
2. 前往 “设置”。
<!-- 2. Go to the "Settings" section. -->
3. 点击 “存储”，并将 “当前对象存储” 配置为 “S3”。
<!-- 3. Click on the "Storage" tab and switch to the "S3" sub-tab. -->
4. 将 **Access Key ID** 和 **Secret Access Key** 粘贴到对应的字段中。
<!-- 4. Insert your **Access Key ID** and **Secret Access Key** in the respective fields. -->
5. 粘贴 **Endpoint**。
<!-- 5. Insert your **Endpoint**. -->
6. **Region** 填写 “auto”（或者你可以填写你存储桶特定的 region）。
<!-- 6. Insert "auto" in the **Region** field. (alternatively you may try to use your bucket specific region) -->
7. 填写你 **Cloudflare R2 存储桶** 的名称。
<!-- 7. Enter the name of your Cloudflare R2 **bucket**. -->
8. 点击 “保存” 按钮。
<!-- 8. Click on the "Save" button. -->

恭喜！你已经成功在 Memos 中配置了 Cloudflare R2 Storage！你现在可以向你的 Cloudflare R2 Storage 存储桶中上传文件了。
<!-- Congratulations! You have successfully configured Cloudflare R2 Storage in Memos. You can now upload to your Cloudflare R2 Storage bucket. -->
