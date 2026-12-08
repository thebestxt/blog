---
slug: 'memos/deploy'
title: '部署'
---

> 在本地、服务器，以及生产环境上安装和运行 Memos。

根据你的环境和运维需求，选择合适的部署方案：

- 速度最快，使用 Docker 进行单实例部署。

- 如果你想要重复配置和轻松升级，使用 Docker Compose。

- 当进行开发或是对 Memos 进行定制，从源代码构建。

- 当你有一个集群时，使用 K8s。

- 在配置 HTTPS 和反向代理之前，进行安全加固。

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
  
  <a class="doc-card" href="./binary"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-download"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">二进制</span><span class="doc-card__desc">无需 Docker 即可安装 Memos。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="./docker"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-box"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">Docker</span><span class="doc-card__desc">快速启动单实例。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  <a class="doc-card" href="./docker-compose"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-box"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">Docker Compose</span><span class="doc-card__desc">针对本地或小型生产环境的结构化部署。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  <a class="doc-card" href="./kubernetes"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-cloudy"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">K8s</span><span class="doc-card__desc">基于集群清单与持久化存储，实现 Memos 的容器编排部署。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="./development"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-cpu"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">从源代码构建</span><span class="doc-card__desc">为自定义构建版本或是开发来自行编译。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
  
  <a class="doc-card" href="./reverse-proxy"><span class="doc-card__icon" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-lock"></use></svg></span><span class="doc-card__body"><span class="doc-card__title">反向代理</span><span class="doc-card__desc">将 Memos 放到 HTTPS 上。</span></span><span class="doc-card__arrow" aria-hidden="true"><svg viewBox="0 0 1024 1024"><use href="#i-arrow-right"></use></svg></span></a>
</div>

同样支持二进制安装，并且当你有服务器主机时，二进制安装更加适用。
