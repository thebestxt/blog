---
title: '故障排除'
slug: 'memos2025/docs/troubleshooting'
---

<!-- ---
title: Troubleshooting
--- -->

:::warning[警告]
这部分的内容适用于高级用户。
<!-- Instructions in this section are for advanced users. -->
:::



## 前言
<!-- ## Introduction -->

本页包含对 Memos 实例进行故障排除的说明。
<!-- This page contains instructions for troubleshooting Memos instances. -->

本文内容基于如下假设：
<!-- Some assumptions are made in the instructions below: -->

- 容器名称是 `memos`。
<!-- - The container name is `memos`. -->
- 数据库驱动是 `sqlite`。
<!-- - The database driver is `sqlite`. -->
- 数据库文件是 `/var/opt/memos/memos_prod.db`。
<!-- - The database file is `/var/opt/memos/memos_prod.db`. -->

:::tip[重要]
`/var/opt/memos/memos_prod.db` 是一个容器 _内_ 的绝对路径。只有在创建容器时提供了与默认值不同的 `MEMOS_DATA` 环境变量时，这个路径才会变化。

<!-- `/var/opt/memos/memos_prod.db` is the standard path _inside_ the container. It will only be different if you have supplied a different `MEMOS_DATA` environment variable on the container creation, which deviates from the default. -->
:::



## 重新启用密码登录
<!-- ## Re-enable password login -->

如果你因单点登录 (SSO) 设置失败而将自己锁定在 Memos 实例之外，则可以按照以下步骤重新启用常规登录。

<!-- If you have locked yourself out of your Memos instance with a failed Single-Sign-On (SSO) setup, you can re-enable regular login by following these steps. -->

- 进入容器 shell：
<!-- - Get a container shell: -->

```bash
docker exec -it memos ash
```

- 安装 SQLite shell
<!-- - Install SQLite shell: -->

  ```bash
  apk add --no-cache sqlite
  ```
- 在数据库上启用密码登录：
<!-- - Enable password login on the database: -->

  ```bash
  sqlite3 /var/opt/memos/memos_prod.db -cmd '.mode csv' <<EOF
    UPDATE system_setting
      SET value = json_patch(value, '{"disallowPasswordLogin": false}')
        WHERE name = 'GENERAL';
  EOF
  ```

:::tip[重要]
这是一个单行命令，请一次性执行。
<!-- This is a single command. Paste at once. -->
:::



- 退出容器 shell：
<!-- - Exit the container shell: -->

  ```bash
  exit
  ```

- 重启容器：
<!-- - Restart the container: -->

  ```bash
  docker restart memos
  ```

## 重设管理员密码
<!-- ## Reset admin password -->

- 进入容器 shell：
<!-- - Get a container shell: -->

  ```bash
  docker exec -it memos ash
  ```

- 安装 SQLite shell
<!-- - Install SQLite shell: -->

  ```bash
  apk add --no-cache sqlite
  ```

- 在数据库中重设密码：
<!-- - Reset the password on the database: -->

  这会将主用户密码更改为 `secret` 并取消用户归档。它还会显示用户名，以防您忘记。

  <!-- This will change the main user password to `secret` and unarchive the user. It will also show the user name, in case you forgot it. -->

  ```bash
  sqlite3 /var/opt/memos/memos_prod.db -cmd '.mode csv' <<EOF
    UPDATE user
      SET password_hash='\$2a\$12\$fWLqtEFiwr0oFwz3I9H6Uu/W7MvPCJGA9fLlTDV5eO2qsH8yUANku',
        row_status = 'NORMAL'
          WHERE id = 1;
    SELECT user.username FROM user WHERE user.id = 1;
  EOF
  ```

:::tip[重要]
这是一个单行命令，请一次性执行。
<!-- This is a single command. Paste at once. -->
:::



- 退出容器 shell：
<!-- - Exit the container shell: -->

  ```bash
  exit
  ```

- 重启容器：
<!-- - Restart the container: -->

  ```bash
  docker restart memos
  ```
