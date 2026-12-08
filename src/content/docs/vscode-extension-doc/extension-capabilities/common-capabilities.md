---
title: '公共功能'
slug: 'vscode-extension-doc/extension-capabilities/common-capabilities'
---

<!-- # Common Capabilities -->

公共功能对于你的插件来说是很重要的一个组成部分，几乎全部的插件都或多或少地使用了这些功能。下面是它们的使用方法。

<!-- Common Capabilities are important building blocks for your extensions. Almost all extensions use some of these functionalities. Here is how you can take advantage of them. -->

## 命令
<!-- ## Command -->

命令是 VS Code 工作的核心。通常你会在使用 VS Code 的过程中打开命令面板来执行命令，或者是使用指定的快捷键来调用命令，或是在右键菜单中间接调用命令。
<!-- Command is central to how VS Code works. You open the Command Palette to execute commands, bind custom keybindings to commands, and right-click to invoke commands in Context Menus. -->

对于命令，一个插件可以：
<!-- An extension could: -->

- 使用 [`vscode.commands`](/documents/vscode-extension-doc/references/vscode-api/#commands) API 注册和调用命令。
<!-- - Register and execute commands with the [`vscode.commands`](/api/references/vscode-api#commands) API. -->
- 使用 [`Contribute 配置项`](/documents/vscode-extension-doc/references/contribution-points/#contributes.commands)，在配置文件中配置命令，让命令在命令面板中可用。
<!-- - Make commands available in the Command Palette with the [`contributes.commands`](/api/references/contribution-points#contributes.commands) Contribution Point. -->

在 [插件指南 / 命令](/documents/vscode-extension-doc/extension-guides/command/) 主题中可以学习更多关于命令的内容。
<!-- Learn more about commands at the [Extension Guides / Command](/api/extension-guides/command) topic. -->

## 配置
<!-- ## Configuration -->

插件可以使用 [`contributes.configuration`](/documents/vscode-extension-doc/references/contribution-points/#contributes.configuration) 来配置插件独有的配置项，并可以使用 [`workspace.getConfiguration`](/documents/vscode-extension-doc/references/vscode-api/#workspace.getConfiguration) API 来读取它们。

<!-- An extension can contribute extension-specific settings with the [`contributes.configuration`](/api/references/contribution-points#contributes.configuration) Contribution Point and read them using the [`workspace.getConfiguration`](/api/references/vscode-api#workspace.getConfiguration) API. -->

## 快捷键
<!-- ## Keybinding -->

插件可以添加自定义的快捷键。你可以在 [`contributes.keybindings`](/documents/vscode-extension-doc/references/contribution-points/#contributes.keybindings) 和 [键位绑定](https://code.visualstudio.com/docs/getstarted/keybindings) 中查看更多关于自定义快捷键的内容。
<!-- An extension can add custom keybindings. Read more in the [`contributes.keybindings`](/api/references/contribution-points#contributes.keybindings) and [Key Bindings](/docs/getstarted/keybindings) topics. -->

## 右键菜单
<!-- ## Context Menu -->

插件可以注册自定义的右键菜单，并可以在 VS Code 界面上不同的位置点击右键时显示。你可以在 [`contributes.menus`](/documents/vscode-extension-doc/references/contribution-points/#contributes.menus) 配置项中查看更多内容。

<!-- An extension can register custom Context Menu items that will be displayed in different parts of the VS Code UI on right-click. Read more at the [`contributes.menus`](/api/references/contribution-points#contributes.menus) Contribution Point. -->

## 数据存储
<!-- ## Data Storage -->

有 4 个位置可以用来存储数据：
<!-- There are four options for storing data: -->

- [`ExtensionContext.workspaceState`](/documents/vscode-extension-doc/references/vscode-api/#ExtensionContext.workspaceState)：工作区存储，可以写入键值对。VS Code 对工作区存储进行管理，并会在再次打开相同工作区的时候保留上次存储的数据。

<!-- - [`ExtensionContext.workspaceState`](/api/references/vscode-api#ExtensionContext.workspaceState): A workspace storage where you can write key/value pairs. VS Code manages the storage and will restore it when the same workspace is opened again. -->

- [`ExtensionContext.globalState`](/documents/vscode-extension-doc/references/vscode-api/#ExtensionContext.globalState)：全局存储，可以写入键值对。VS Code 对全局存储进行管理，并会在每次插件激活时保留存储过的数据。可以在 `globalState` 上使用 `setKeysForSync` 来管理哪些 key 需要同步。

<!-- - [`ExtensionContext.globalState`](/api/references/vscode-api#ExtensionContext.globalState): A global storage where you can write key/value pairs. VS Code manages the storage and will restore it for each extension activation. You can selectively synchronize key/value pairs in global storage by setting the keys for sync using `setKeysForSync` method on `globalState`. -->

- [`ExtensionContext.storageUri`](/documents/vscode-extension-doc/references/vscode-api/#ExtensionContext.storageUri)：一个工作区特定的存储位置，指向一个你的插件具有读写权限的本地目录。用于存储一些只能从当前工作区访问的大型文件。

<!-- - [`ExtensionContext.storageUri`](/api/references/vscode-api#ExtensionContext.storageUri): A workspace specific storage URI pointing to a local directory where your extension has read/write access. This is a good option if you need to store large files that are accessible only from the current workspace. -->

- [`ExtensionContext.globalStorageUri`](/documents/vscode-extension-doc/references/vscode-api/#ExtensionContext.globalStorageUri)：一个全局特定的存储位置，指向一个你的插件具有读写权限的本地目录。用于存储一些全部工作区都可以访问的大型文件。
<!-- - [`ExtensionContext.globalStorageUri`](/api/references/vscode-api#ExtensionContext.globalStorageUri): A global storage URI pointing to a local directory where your extension has read/write access. This is a good option if you need to store large files that are accessible from all workspaces. -->

插件的上下文环境在 [插件入口文件](/documents/vscode-extension-doc/get-started/extension-anatomy/#extension-entry-file) `active` 方法中是可用的。
<!-- The extension context is available to the `activate` function in the [Extension Entry File](/api/get-started/extension-anatomy#extension-entry-file). -->

### setKeysForSync 示例
<!-- ### setKeysForSync example -->

如果你的插件需要在不同设备之间保留一些用户状态，请使用 `vscode.ExtensionContext.globalState.setKeysForSync`，将这些状态保存在 [备份和同步设置](https://code.visualstudio.com/docs/editor/settings-sync) 中。
<!-- If your extension needs to preserve some user state across different machines then provide the state to [Setting Sync](/docs/editor/settings-sync) using `vscode.ExtensionContext.globalState.setKeysForSync`. -->

你可以使用下面的示例：
<!-- You can use the following pattern: -->

```TypeScript
// 当插件激活时
const versionKey = 'shown.version';
context.globalState.setKeysForSync([versionKey]);

// 稍后，当页面加载完毕
const currentVersion = context.extension.packageJSON.version;
const lastVersionShown = context.globalState.get(versionKey);
if (isHigher(currentVersion, lastVersionShown)) {
    context.globalState.update(versionKey, currentVersion);
}
```

设备间共享数据有助于避免一些类似用户重复看到欢迎页面或是更新页面的问题。
<!-- Sharing state across machines can help avoid the problem of users seeing multiple instances of a welcome or update page, by sharing dismissed or viewed flags. -->

## 显示提示信息
<!-- ## Display Notifications -->

几乎全部的插件都需要向用户展示信息。VS Code 提供了 3 个 API，用于显示不同严重程度的信息：
<!-- Almost all extensions need to present information to the user at some point. VS Code offers three APIs for displaying notification messages of different severity: -->

- [`window.showInformationMessage`](/documents/vscode-extension-doc/references/vscode-api/#window.showInformationMessage)
- [`window.showWarningMessage`](/documents/vscode-extension-doc/references/vscode-api/#window.showWarningMessage)
- [`window.showErrorMessage`](/documents/vscode-extension-doc/references/vscode-api/#window.showErrorMessage)

## 快速选取
<!-- ## Quick Pick -->

使用 [`vscode.QuickPick`](/documents/vscode-extension-doc/references/vscode-api/#QuickPick) API 可以为用户提供便捷的输入体验，或者让用户在多个选项里选择其中之一。可以使用 [快捷输入示例](https://github.com/microsoft/vscode-extension-samples/tree/main/quickinput-sample) 快速了解这个 API。

<!-- With the [`vscode.QuickPick`](/api/references/vscode-api#QuickPick) API, you can easily collect user input or let the user make a selection from multiple options. The [QuickInput sample](https://github.com/microsoft/vscode-extension-samples/tree/main/quickinput-sample) illustrates the API. -->

## 文件选择器
<!-- ## File Picker -->

插件可以使用 [`window.showOpenDialog`](/documents/vscode-extension-doc/references/vscode-api/#window.showOpenDialog) API 来打开一个系统的文件选择器，让用户选择文件或是文件夹。
<!-- Extensions can use the [`window.showOpenDialog`](/api/references/vscode-api#window.showOpenDialog) API to open the system file picker and select files or folders. -->

## 输出通道
<!-- ## Output Channel -->

输出面板中显示了很多 [`输出通道`](/documents/vscode-extension-doc/references/vscode-api/#OutputChannel)，输出通道是一个很好的展示日志的位置。你可以调用 [`window.createOutputChannel`](/documents/vscode-extension-doc/references/vscode-api/#window.createOutputChannel) API 来使用。

The Output Panel displays a collection of [`OutputChannel`](/api/references/vscode-api#OutputChannel), which are great for logging purpose. You can easily take advantage of it with the [`window.createOutputChannel`](/api/references/vscode-api#window.createOutputChannel) API.

## 进度 API
<!-- ## Progress API -->

你可以使用 [`vscode.Progress`](/documents/vscode-extension-doc/references/vscode-api/#Progress) API 来为用户显示进度。

<!-- You can use the [`vscode.Progress`](/api/references/vscode-api#Progress) API for reporting progress updates to the user. -->

通过设置 [`ProgressLocation`](/documents/vscode-extension-doc/references/vscode-api/#ProgressLocation) 选项，你可以让进度在不同的位置显示。

<!-- Progress can be shown in different locations using the [`ProgressLocation`](/api/references/vscode-api#ProgressLocation) option: -->

- 在提示区中
<!-- - In the Notifications area -->
- 在版本控制区中
<!-- - In the Source Control view -->
- 在 VS Code 窗口中的一般进度信息
<!-- - General progress in the VS Code window -->

[进度 示例](https://github.com/microsoft/vscode-extension-samples/tree/main/progress-sample) 更详细地解释了这个 API。

<!-- The [Progress sample](https://github.com/microsoft/vscode-extension-samples/tree/main/progress-sample) illustrates this API. -->
