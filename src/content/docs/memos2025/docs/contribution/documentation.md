---
title: '贡献文档'
slug: 'memos2025/docs/contribution/documentation'
---

<!-- ---
title: Contribute to documentation
--- -->

## 前提条件
<!-- ## Prerequisite -->

- [懂得如何贡献](https://docs.github.com/en/get-started/quickstart/contributing-to-projects)
<!-- - [Know how to contribute](https://docs.github.com/en/get-started/quickstart/contributing-to-projects) -->
- [Node.js](https://nodejs.org), requires version >=18.0
- [pnpm](https://pnpm.io), requires version >=8.0
- Preferably a markdown editor, Here's a few: [Visual studio code](https://code.visualstudio.com/), [Typora](https://typora.io/). (If not, any text editor is fine)
- [Git](https://git-scm.com/downloads)

## 参与步骤
<!-- ## Step by step -->

1. 克隆你 Fork 的仓库：
<!-- 1. Clone your forked repo: -->

```bash
git clone https://github.com/<You username>/dotcom
```

2. 启动开发环境:
<!-- 2. Start the dev environment: -->

   1. 安装依赖：
   <!-- 1. Install dependencies: -->

      ```bash
      npm install
      ```

   2. 启动开发服务：

      ```bash
      npm run dev
      ```

   现在，网站已经运行在 http://localhost:3000。它支持热重载。
   <!-- Now, the website should be running at http://localhost:3000. It will support live reload upon code changes. -->

3. 在 `content` 目录下创建正确的 markdown 文件。
<!-- 3. Create corresponding markdown files under the `content` folder in the corresponding location. -->

   **注意**：如果你正在编辑一个全新的章节，你需要添加：
   <!-- **Note**: If it's a whole new section you are adding: -->

   1. 在 `content` 下创建正确的目录。
   <!-- 1. Create the corresonding folder under `content` -->
   2. 在新目录下创建一个 `index.md` 文件。
   <!-- 2. Add a `index.md` file inside you newly created folder -->
   3. 复制你的内容到 index.md。
   <!-- 3. Copy what you added in step 6. to the index.md -->
   4. 将 `##` 中的内容替换为：
   <!-- 4. Replace the title in `##` with: -->

      ```yaml
          ---
          title: <Your title>
          ---
      ```
4. 将你的链接添加到 [DOCS_NODES](https://github.com/usememos/dotcom/blob/main/src/app/docs/%5B%5B...slug%5D%5D/navigation.tsx#L16)。
<!-- 4. Add your link into [DOCS_NODES](https://github.com/usememos/dotcom/blob/main/src/app/docs/%5B%5B...slug%5D%5D/navigation.tsx#L16). -->

5. 尽情创作！
<!-- 5. Enjoy writing! -->
