---
title: '本地存储'
slug: 'memos2025/docs/advanced-settings/local-storage'
---

<!-- ---
title: Local Storage
--- -->

Memos 支持使用本地存储来保存你的文件。你可以使用本地存储，将你的资源保存在你自己的服务器上。
<!-- Memos supports save your files to local storage. You can use local storage to store your resources in your own server. -->

![alt text](/uploads/documents/memos2025/docs/advanced-settings/local-storage/image.png)

## 配置
<!-- ## Configuration -->

启用本地存储后，你可以设置存储路径。
<!-- When you enable local storage, you can configure the storage path template. -->

![alt text](/uploads/documents/memos2025/docs/advanced-settings/local-storage/image-1.png)

存储路径相对于你的数据库文件目录。Memos 支持动态的存储路径。你可以在存储路径中使用下列变量：
<!-- The local storage path is relative to your database file. And Memos supports a dynamic storage path. You can use the following variables in the storage path: -->

- `{year}`: 当前年。
<!-- - `{year}`: The current year. -->
- `{month}`: 当前月。
<!-- - `{month}`: The current month. -->
- `{day}`: 当前日期。
<!-- - `{day}`: The current day. -->
- `{hour}`: 当前小时。
<!-- - `{hour}`: The current hour. -->
- `{minute}`: 当前分钟。
<!-- - `{minute}`: The current minute. -->
- `{second}`: 当前秒。
<!-- - `{second}`: The current second. -->
- `{timestamp}`: 当前时间戳。
<!-- - `{timestamp}`: The current timestamp. -->
- `{filename}`: 原始文件名。例如 `good-screenshot.png`。
<!-- - `{filename}`: The original filename. e.g. `good-screenshot.png` -->

![alt text](/uploads/documents/memos2025/docs/advanced-settings/local-storage/image-2.png)

例如，你可以将存储路径设置为 `assets/{year}/{month}/{day}/{timestamp}_{filename}`，文件将会被保存到 `./assets/2020/01/01/1577808000_your-file-name.jpg`。
<!-- For example, if you set the storage path to `assets/{year}/{month}/{day}/{timestamp}_{filename}`, the file will be saved to `./assets/2020/01/01/1577808000_your-file-name.jpg`. -->
