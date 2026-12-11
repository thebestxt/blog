---
title: '给 Astro 博客接入 Artalk 评论系统'
description: '记录 Artalk 服务部署、Astro 前端接入，以及 GitHub 登录、邮箱登录和匿名评论的配置。'
date: '2026-12-11 16:05:00'
updateDate: '2026-12-11 16:05:00'
category: 技术学习
tags: ['Artalk', '评论系统', 'Astro']
---

> **AI 生成说明**
>
> 本文由 AI 起草，命令和配置经过人工核对后整理。
>
> - 模型：DeepSeek `deepseek-flash`
> - Harness：DeepSeek Harness（DSH），Web GUI 会话
> - 项目：Astro 7 + Artalk 2.10.1
> - 最终方案：评论服务 `comment.thebestxt.cc`，只开启 GitHub 登录、邮箱登录，并允许匿名评论
> - AI 负责初稿、代码片段和排错记录，实际服务器配置与验证由站长完成

## 为什么选 Artalk

博客是纯静态的 Astro 站点，评论需要一个独立后端。选 Artalk 的原因很简单：

- 单个 Go 服务，资源占用低；
- 自带管理后台；
- 支持 GitHub 等社交登录，也支持邮箱验证码登录；
- 可以允许匿名评论，不强制读者注册；
- 数据存在自己的 SQLite 里，备份就是拷一个文件。

最终只保留两种登录方式：

1. **GitHub**：适合技术读者；
2. **邮箱**：不要求第三方账号。

同时开启 **匿名评论**，不想登录的人填昵称和邮箱就能评论。

## 一、启动 Artalk 服务

用 Docker Compose 部署，目录结构大概是这样：

```text
/data/www/artalk/
├── docker-compose.yml
└── data/
    └── artalk.db
```

`docker-compose.yml`：

```yaml
services:
  artalk:
    image: artalk/artalk-go:latest
    container_name: artalk
    restart: unless-stopped
    ports:
      - '127.0.0.1:23366:23366'
    volumes:
      - ./data:/data
    environment:
      TZ: Asia/Shanghai
      ATK_DB_FILE: /data/artalk.db
      ATK_SITE_DEFAULT: TheBestXT.cc
      ATK_SITE_URL: https://thebestxt.cc
      ATK_TRUSTED_DOMAINS: https://thebestxt.cc
```

启动：

```bash
docker compose up -d
docker compose logs -f artalk
```

然后通过 Nginx 把 `comment.thebestxt.cc` 反代到 `127.0.0.1:23366`，配置 HTTPS。后台地址是：

```text
https://comment.thebestxt.cc/sidebar/
```

> 国内服务器拉 Docker Hub 失败时，可以在本地 `docker pull --platform linux/amd64 artalk/artalk-go:latest`，`docker save` 后传到服务器 `docker load`，再在 compose 里加 `pull_policy: never`。也可以用国内镜像加速器。

## 二、Astro 前端接入

不需要安装 npm 包，直接使用 Artalk 服务端自带的静态资源：

```text
https://comment.thebestxt.cc/dist/Artalk.js
https://comment.thebestxt.cc/dist/Artalk.css
```

组件简化后大概是这样：

```astro
---
const ARTALK_SERVER = 'https://comment.thebestxt.cc';
const ARTALK_SITE = 'TheBestXT.cc';
---

<section class="comments">
  <h2>评论</h2>
  <div id="artalk-comments"></div>
</section>

<link rel="stylesheet" href={`${ARTALK_SERVER}/dist/Artalk.css`} />
<script is:inline src={`${ARTALK_SERVER}/dist/Artalk.js`}></script>

<script is:inline define:vars={{ ARTALK_SERVER, ARTALK_SITE }}>
  (() => {
    const isDark = () => document.documentElement.dataset.theme === 'dark';

    const boot = () => {
      if (!window.Artalk) {
        window.setTimeout(boot, 60);
        return;
      }

      const instance = window.Artalk.init({
        el: '#artalk-comments',
        server: ARTALK_SERVER,
        site: ARTALK_SITE,
        pageKey: location.pathname,
        pageTitle: document.title,
        darkMode: isDark(),
      });

      const sync = () => instance.setDarkMode(isDark());
      sync();

      new MutationObserver(sync).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    };

    boot();
  })();
</script>
```

几个关键点：

- `window.Artalk` 是模块对象，调用 `window.Artalk.init(...)`，不是直接 `new Artalk(...)`；
- `pageKey` 用当前路径，保证每篇文章的评论互相独立；
- `darkMode` 只接受布尔值或 `'auto'`，**不要写 `'inherit'`**。传字符串会被当成 truthy，导致白天也显示深色评论区；
- 用 `MutationObserver` 监听 `data-theme`，博客切换主题时评论区同步切换。

最后在文章页、文档页的底部引入这个组件即可。

## 三、配置 GitHub 登录

进入 Artalk 后台：

```text
设置 → 社交登录
```

先确认全局 **Callback URL** 是模板：

```text
https://comment.thebestxt.cc/api/v2/auth/{provider}/callback
```

### 创建 GitHub OAuth App

打开 GitHub：

```text
Settings → Developer settings → OAuth Apps → New OAuth App
```

填写：

- Homepage URL：`https://thebestxt.cc`
- Authorization callback URL：`https://comment.thebestxt.cc/api/v2/auth/github/callback`

注意：**GitHub 应用里要填具体地址**，不能填带 `{provider}` 的模板；模板只属于 Artalk。

创建后拿到：

- Client ID
- Client Secret

填到 Artalk 的 GitHub 配置里，保存后重启 Artalk 或刷新后台配置。

## 四、配置邮箱登录

在 Artalk 后台的社交登录里启用 **邮箱**，然后配置 SMTP：

```text
SMTP Host: smtp.example.com
SMTP Port: 465
SMTP User: you@example.com
SMTP Password: 你的 SMTP 授权码
发件人: you@example.com
```

启用后，评论框顶部不再显示昵称/邮箱/网址，而是显示登录按钮。读者输入邮箱，Artalk 会发送验证码；验证成功后才能评论，评论会带“邮箱已验证”标记。

邮箱登录依赖 SMTP 可用。如果验证码一直收不到，先检查：

- 465 端口是否被服务器放行；
- 是否使用了邮箱的“授权码”而不是登录密码；
- 发件人地址是否和 SMTP 账号一致。

## 五、开启匿名评论

后台开启：

```text
允许匿名评论
```

开启后，登录弹窗底部会出现“跳过，不验证”的入口。读者可以：

- 用 GitHub 登录；
- 用邮箱验证码登录；
- 或者跳过登录，填写昵称和邮箱后直接评论。

匿名评论建议同时开启：

- 评论审核；
- 验证码；
- 频率限制或反垃圾关键词。

否则容易被脚本刷评论。

## 六、管理员不是看昵称

Artalk 判断管理员看的是后端的 `is_admin` 字段，不是评论昵称。

管理员在 `admin_users` 里配置，至少包含：

```yaml
admin_users:
  - name: xt
    email: xt@example.com
    password: '加密后的密码'
    badge_name: 管理员
    badge_color: '#2c49a5'
```

只有 `name` 和 `email` 都匹配的用户才会被同步为管理员。GitHub 登录本身不会自动获得管理员权限，不要把“昵称叫 xt”当成管理员认证。

## 七、最后检查

- [ ] `comment.thebestxt.cc` 可以打开后台并登录；
- [ ] `trusted_domains` 包含博客正式域名；
- [ ] GitHub 回调地址精确匹配；
- [ ] SMTP 能收到验证码；
- [ ] 匿名评论可以提交；
- [ ] 白天/黑夜模式下评论区文字都清晰；
- [ ] `data/artalk.db` 已纳入定期备份。

这样评论系统就算配置完成了。
