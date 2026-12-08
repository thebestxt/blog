---
title: '数据库驱动'
slug: 'memos2025/docs/install/database'
---

<!-- # Database Drivers -->

Memos 支持下列数据库类型：
<!-- Memos supports the following database types: -->

- SQLite (默认支持)
<!-- - SQLite (default) -->
- MySQL (从 0.16.1 开始支持)
<!-- - MySQL (Starting from version 0.16.1) -->
- PostgreSQL (从 0.18.0 开始支持)
<!-- - PostgreSQL (Starting from version 0.18.0) -->

## 使用 MySQL
<!-- ## Using MySQL -->

> 推荐使用 MySQL 8.0 或更高版本。默认的字符集和排序规则分别是 `utf8mb4` 和 `utf8mb4_unicode_ci`。

<!-- > MySQL version 8.0 or higher is recommended. Default charset and collation are `utf8mb4` and `utf8mb4_unicode_ci` respectively. -->

默认情况下，Memos 使用 SQLite 作为数据库驱动。要切换到 MySQL，你可以使用以下步骤：

<!-- By default, Memos continues to use SQLite as the default database driver. To switch to MySQL, you can use the following steps: -->


- **--driver** _mysql_ : 这个参数指定 Memos 应该使用 `mysql` 驱动而不是默认的 `sqlite`。
<!-- - **--driver** _mysql_ : This argument specifies that Memos should use the `mysql` driver instead of the default `sqlite`. -->

- **--dsn** _dbuser:dbpass@tcp(dbhost)/dbname_ : 提供你的 MySQL 服务的详细链接信息。
<!-- - **--dsn** _dbuser:dbpass@tcp(dbhost)/dbname_ : Provides the connection details for your MySQL server. -->

你可以使用如下命令来通过 Docker 启动 Memos：
<!-- You can start Memos with Docker using the following command: -->

```shell
docker run -d --name memos -p 5230:5230 -v ~/.memos/:/var/opt/memos neosmemo/memos:stable --driver mysql --dsn 'root:password@tcp(localhost)/memos_prod'
```

你也可以通过环境变量来设置这些值：
<!-- Additionally, you can set these configurations via environment variables: -->

```shell
MEMOS_DRIVER=mysql
MEMOS_DSN=root:password@tcp(localhost)/memos_prod
```

## 使用 PostgreSQL
<!-- ## Using PostgreSQL -->

从 0.18.0 开始，Memos 也支持使用 PostgreSQL 作为数据库驱动了。要切换到 PostgreSQL，你可以使用如下步骤：
<!-- Starting from version 0.18.0, Memos also supports PostgreSQL as a database driver. To switch to PostgreSQL, you can use the following steps: -->

- **--driver** _postgres_ : 这个参数指定 Memos 应该使用 `postgres` 驱动而不是默认的 `sqlite`。
<!-- - **--driver** _postgres_ : This argument specifies that Memos should use the `postgres` driver instead of the default `sqlite`. -->

- **--dsn** _postgresql://postgres:PASSWORD@localhost:5432/memos_ : 提供你的 PostgreSQL 服务的详细链接信息。
<!-- - **--dsn** _postgresql://postgres:PASSWORD@localhost:5432/memos_ : Provides the connection details for your PostgreSQL server. -->

你可以使用如下命令来通过 Docker 启动 Memos：
<!-- You can start Memos with Docker using the following command: -->

```shell
docker run -d --name memos -p 5230:5230 -v ~/.memos/:/var/opt/memos neosmemo/memos:stable --driver postgres --dsn 'postgresql://postgres:PASSWORD@localhost:5432/memos'
```

你也可以通过环境变量来设置这些值：
<!-- Additionally, you can set these configurations via environment variables: -->

```shell
MEMOS_DRIVER=postgres
MEMOS_DSN=postgresql://root:password@localhost:5432/memos
```

注意，如果 PostgreSQL 服务器未配置为支持 SSL 连接，则需要将 ?sslmode=disable 添加到 DSN。
<!-- Note that if the PostgreSQL server is not configured to support SSL connections you will need to add `?sslmode=disable` to the DSN. -->

你可以选择最适合你的数据库驱动，并为 Memos 进行对应的配置。
<!-- Choose the database driver that best suits your needs and configure Memos accordingly. -->

## Docker Compose 示例
<!-- ## Docker Compose Example -->

下面的 `compose.yml` 展示了使用 PostgreSQL 数据库来配置 Memos。
<!-- The `compose.yml` below demonstrates the usage of Memos with a PostgreSQL database. -->

```yml
version: "3.0"
services:
  memos:
    image: neosmemo/memos:stable
    restart: always
    depends_on:
      - db
    ports:
      - 5230:5230
    environment:
      - MEMOS_DRIVER=postgres
      - MEMOS_DSN=user=memos password=secret dbname=memosdb host=db sslmode=disable

  db:
    image: postgres:16.1
    restart: unless-stopped
    volumes:
      - "./database:/var/lib/postgresql/data/"
    environment:
      POSTGRES_USER: memos
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: memosdb
```

## 不同数据库驱动之间的数据迁移
<!-- ## Migrating data between different drivers -->

你可以使用任意脚本来处理这件事，例如我让 ChatGPT 协助我来创建一个从 SQLite 迁移到 MySQL 的 Python 脚本：[SQLite to MySQL Migration](https://chat.openai.com/share/5a9b9e03-3666-4eb2-b9d9-31688729fcd3)。
<!-- You can do this with some scripting language, for example I used ChatGPT to help me implement a SQLite to MySQL Python script: [SQLite to MySQL Migration](https://chat.openai.com/share/5a9b9e03-3666-4eb2-b9d9-31688729fcd3). -->

类似地，你也使用同样的方法创建一个 SQLite 迁移到 PostgreSQL 的脚本
<!-- Similarly, you can make a SQLite to PostgreSQL script. -->
