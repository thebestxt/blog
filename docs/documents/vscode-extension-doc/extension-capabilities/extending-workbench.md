---
# DO NOT TOUCH — Managed by doc writer
ContentId: e0d5bd37-f020-4235-ad81-c977baaeb24f
DateApproved: 06/05/2024

# Summarize the whole topic in less than 300 characters for SEO purpose
MetaDescription: Explain how to extend Visual Studio Code's workbench area with custom UI components
---

# 扩展工作区

「工作区」是 VS Code 全部用户界面元素的统称，包含：
<!-- "Workbench" refers to the overall Visual Studio Code UI that encompasses the following UI components: -->

- 标题栏
<!-- - Title Bar -->
- 活动栏
<!-- - Activity Bar -->
- 侧边栏
<!-- - Side Bar -->
- 面板
<!-- - Panel -->
- 编辑器组
<!-- - Editor Group -->
- 状态栏
- Status Bar

VS Code 提供了各式各样的 API，让你可以在工作区中添加你的自定义组件。举个例子，如下图所示：
<!-- VS Code provides various APIs that allow you to add your own components to the Workbench. For example, in the image below: -->

![workbench-contribution](images/extending-workbench/workbench-contribution.png)

- 活动栏：[Azure App Service 插件](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-azureappservice) 添加了一个 [视图容器](#views-container)
<!-- - Activity Bar: The [Azure App Service extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-azureappservice) adds a [View Container](#views-container) -->
- 侧边栏：内置的 [NPM 插件](https://github.com/microsoft/vscode/tree/main/extensions/npm) 在浏览视图中添加了一个 [tree-view](#tree-view)。
<!-- - Side Bar: The built-in [NPM extension](https://github.com/microsoft/vscode/tree/main/extensions/npm) adds a [Tree View](#tree-view) to the Explorer View -->
- 编辑器组：内置的 [Markdown 插件](https://github.com/microsoft/vscode/tree/main/extensions/markdown-language-features) 在其它编辑器组的旁边添加了一个 [Webview](#webview)
<!-- - Editor Group: The built-in [Markdown extension](https://github.com/microsoft/vscode/tree/main/extensions/markdown-language-features) adds a [Webview](#webview) next to other editors in the Editor Group -->
- 状态栏：[VSCodeVim 插件](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim) 在状态栏中添加了一个 [状态栏项目](#status-bar-item)。
<!-- - Status Bar: The [VSCodeVim extension](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim) adds a [Status Bar Item](#status-bar-item) in the Status Bar -->

## 视图容器 {#views-container}

使用 [`contributes.viewsContainers`](/documents/vscode-extension-doc/references/contribution-points#contributes.viewsContainers) Contribute 配置项，你可以在内置的 5 个容器中添加视图容器。你可以在 [树形结构视图](/documents/vscode-extension-doc/extension-guides/tree-view) 主题中了解更多。
<!-- With the [`contributes.viewsContainers`](/api/references/contribution-points#contributes.viewsContainers) Contribution Point, you can add new Views Containers that display next to the five built-in Views Containers. Learn more at the [Tree View](/api/extension-guides/tree-view) topic. -->

## 树形结构视图 {#tree-view}

使用 [`contributes.views`](/documents/vscode-extension-doc/references/contribution-points#contributes.views) Contribute 配置项，你可以在任何的视图容器中添加新的视图。你可以在 [树形结构视图](/documents/vscode-extension-doc/extension-guides/tree-view) 中查看更多。
<!-- With the [`contributes.views`](/api/references/contribution-points#contributes.views) Contribution Point, you can add new Views that display in any of the View Containers. Learn more at the [Tree View](/api/extension-guides/tree-view) topic. -->

## Webview {#webview}

Webview 是基于 HTML/CSS/JavaScript 的可高度定制的视图。它们在编辑器标签组中，在紧挨着文本编辑器的旁边显示。你可以在 [Webview 指南](/documents/vscode-extension-doc/extension-guides/webview) 中查看更多相关的内容。


<!-- Webviews are highly customizable views built with HTML/CSS/JavaScript. They display next to text editors in the Editor Group areas. Read more about Webview in the [Webview guide](/api/extension-guides/webview). -->

## 状态栏项目 {#status-bar-item}

插件可以创建自定义的在状态栏中显示的 [`状态栏项目`](/documents/vscode-extension-doc/references/vscode-api#StatusBarItem)。状态栏项目可以显示文本和图标，并且可以在点击时执行命令。
<!-- Extensions can create custom [`StatusBarItem`](/api/references/vscode-api#StatusBarItem) that display in the Status Bar. Status Bar Items can show text and icons and run commands on click events. -->

- 显示文本和图标
<!-- - Show text and icons -->
- 点击时运行命令
<!-- - Run a command on click -->

你可以查看 [状态栏插件示例](https://github.com/microsoft/vscode-extension-samples/tree/main/statusbar-sample) 来了解更多关于状态栏插件的信息。
<!-- You can learn more by reviewing the [Status Bar extension sample](https://github.com/microsoft/vscode-extension-samples/tree/main/statusbar-sample). -->
