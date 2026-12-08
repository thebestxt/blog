---
title: '升级'
slug: 'memos2025/docs/install/upgrade'
---

<!-- ---
title: Upgrade
--- -->

## 手动升级
<!-- ## Manual Upgrade -->

要升级 Memos 到最新版本，使用如下步骤：
<!-- To upgrade Memos to the latest version, perform the following steps: -->

1. 首先，停止并移除旧容器。
<!-- 1. First, stop and remove the old container: -->

```sh
docker stop memos && docker rm memos
```

2. 虽然不是必选项，但还是 **推荐** 你备份数据：
<!-- 2. Although optional, it's **recommended** to back up your database: -->

```sh
cp -r ~/.memos/memos_prod.db ~/.memos/memos_prod.db.bak
```

或者是
<!-- or -->

```sh
tar -czvf ~/.memos/memos_prod.db_$(date +%Y%m%d).tar.gz ~/.memos/memos_prod.db
```

3. 接下来，拉取最新的 memos 镜像：
<!-- 3. Next, pull the latest memos image: -->

```sh
docker pull neosmemo/memos:stable
```

4. 最后，按照 [Docker Run](/documents/memos2025/docs/install/container-install/#docker-run) 中的步骤启动 Memos。更新好的 Memos 实例将启动并运行，同时具有最新的更新内容和特性。
<!-- 4. Finally, start Memos by following the steps outlined in the [Docker Run](/docs/install/container-install#docker-run) section. Your upgraded Memos instance will now be up and running with the latest enhancements and features. -->

## 自动升级
<!-- ## Automatic Upgrades -->

Memos 可以通过 [Watchtower](https://github.com/containrrr/watchtower) 来进行自动升级。
<!-- Memos can be automatically upgraded by [Watchtower](https://github.com/containrrr/watchtower). -->

:::danger[注意]
建议在自动更新的同时使用自定义的自动数据备份策略。通过这种方法，你可以在需要时轻松回滚到以前的版本。

<!-- It's advised that you use a custom automatic data backup strategy in parallel to automatic updates. This way, you can easily roll back to a previous version if needed. -->

虽然自动更新通常来说会正常运行，但还是可能会在你使用 `latest` 或 `stable` 标签时出现问题，因为它们会在收到主要或次要版本升级时更新数据库模式的更新。
<!-- While automatic updates usually work well, they can cause issues if you use the `latest` or even the `stable` tag, as they can receive major and minor version upgrades with database schema changes. -->
:::

:::tip[提示]

补丁版本的升级是安全的，因为它们只包含了 bug 修复和一些很小的代码上的修改。
<!-- Patch version upgrades are safe, as they only contain bug fixes and small changes to the codebase. -->

如果想要只接受补丁版本的自动更新，使用一个 **主要**.**次要** 的标签即可，例如 `0.22`。
<!-- To only receive **Patch** version updates automatically, use a **Major**.**Minor** tag like `0.22`. -->
:::



下面是一个启动 Memos 和 Watchtower 的 `docker-compose.yml` 示例。Watchover 会在每天凌晨 4:00 检查更新，如果你需要设置一个自定义的时间，你可以编写你自己的 [cron 表达式](https://crontab.cronhub.io)。
<!-- The following is a sample docker-compose.yml that spins up Memos and Watchtower. Watchtower will check for updates every day at 4 AM. If you need to set a custom schedule, write your own [cron expression](https://crontab.cronhub.io). -->

```yaml
services:
  memos:
    image: neosmemo/memos:stable
    labels: { com.centurylinklabs.watchtower.enable: true }
    container_name: memos
    hostname: memos
    restart: unless-stopped
    ports: ["5230:5230"]
    volumes:
      - ~/.memos:/var/opt/memos

  watchtower:
    image: containrrr/watchtower:1.7.1
    container_name: watchtower
    restart: unless-stopped
    command: --stop-timeout 60s --cleanup --schedule "0 0 4 * * *" --label-enable
    volumes: ["/var/run/docker.sock:/var/run/docker.sock"]
```

:::tip[提示]
通过使用 `--label-enable` 设置 Watchtower 并使用标签 `com.centurylinklabs.watchtower.enable: true` 设置 Memos 容器，则只有 Memos 容器会被更新，而其他容器则保持不变。
<!-- By setting up Watchtower with `--label-enable` and the Memos container with the label `com.centurylinklabs.watchtower.enable: true`, only the Memos container will be updated, leaving other containers untouched. -->
:::

