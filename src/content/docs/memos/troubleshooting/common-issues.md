---
title: '常见问题'
slug: 'memos/troubleshooting/common-issues'
---

<!-- # Common Issues -->

<!-- > Common startup, storage, database, and proxy problems. -->
> 常见的启动、存储、数据库、代理等问题

## Port already in use

<!-- Change the port with `--port` or `MEMOS_PORT` and restart the server. -->
使用 `--port` 或 `MEMOS_PORT` 更换程序端口，重启服务。

## Cannot write to the data directory

<!-- Ensure the data directory exists and is writable by the Memos process. You can set it with `--data` or `MEMOS_DATA`. -->
确认数据目录是否存在，并对 Memos 进程可写。你可以通过 `--data` 或 `MEMOS_DATA` 对其进行设置。

## Database connection errors

<!-- Verify the driver and DSN: -->
检查数据库驱动和 DSN：

<!-- - `MEMOS_DRIVER` should be `sqlite`, `mysql`, or `postgres`. -->
- `MEMOS_DRIVER` 应该是 `sqlite`、`mysql`、 `postgres` 其中之一。
<!-- - `MEMOS_DSN` should use the correct DSN format for your database. -->
- `MEMOS_DSN` 应该使用正确的 DSN format 格式

<!-- ## Reverse proxy issues -->
## 反向代理相关问题

<!-- If you run behind a reverse proxy, make sure: -->
如果你正在使用反向代理，请确认：

<!-- - `MEMOS_INSTANCE_URL` matches the public URL -->
- `MEMOS_INSTANCE_URL` 是实例的公共访问连接
<!-- - the proxy forwards standard headers (`Host`, `X-Forwarded-*`) -->
- 代理使用了标准的请求头（`Host`、`X-Forwarded-*`）

<!-- ## Docker starts but the app does not respond -->
## Docker 启动了但应用没有返回信息

<!-- Check: -->
请检查：

- `docker logs memos`
<!-- - whether the host port is already occupied -->
- 端口是否已经被占
<!-- - whether the mounted data directory is writable -->
- 挂载的数据目录是否可写

<!-- ## Attachments are missing after migration -->
## 迁移后附件丢失

<!-- Confirm which storage backend the instance uses. If attachments are stored outside the database, they must be migrated and backed up separately. -->

确认实例所使用的存储后端。如果附件在数据库之外存储，则需要单独进行迁移。
