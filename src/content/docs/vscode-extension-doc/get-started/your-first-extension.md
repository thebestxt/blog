---
title: '起步：第一个插件'
slug: 'vscode-extension-doc/get-started/your-first-extension'
---

本篇文档中，我们会向你介绍构建插件的基本概念。请确保你已经安装了 [Node.js](https://nodejs.org) 和 [Git](https://git-scm.com/)。
<!-- In this topic, we'll teach you the fundamental concepts for building extensions. Make sure you have [Node.js](https://nodejs.org) and [Git](https://git-scm.com/) installed. -->

首先，使用 [Yeoman](https://yeoman.io/) 和 [VS Code 插件生成器](https://www.npmjs.com/package/generator-code) 来创建一个 TypeScript 或 JavaScript 项目。
<!-- First, use [Yeoman](https://yeoman.io/) and [VS Code Extension Generator](https://www.npmjs.com/package/generator-code) to scaffold a TypeScript or JavaScript project ready for development. -->

- 如果你不想安装 Yeoman，可以运行如下的命令：
<!-- - If you do not want to install Yeoman for later use, run the following command: -->

  ```bash
  npx --package yo --package generator-code -- yo code
  ```
- 如果你想要全局安装 Yeoman，请运行以下命令：
<!-- - If you instead want to install Yeoman globally to ease running it repeatedly, run the following command: -->

  ```bash
  npm install --global yo generator-code

  yo code
  ```

对于 TypeScript 项目，你需要填写如下字段：
<!-- For a TypeScript project, fill out the following fields: -->

```bash
# ? What type of extension do you want to create? New Extension (TypeScript)
# ? What's the name of your extension? HelloWorld
### Press <Enter> to choose default for all options below ###

# ? What's the identifier of your extension? helloworld
# ? What's the description of your extension? LEAVE BLANK
# ? Initialize a git repository? Yes
# ? Bundle the source code with webpack? No
# ? Which package manager to use? npm

# ? Do you want to open the new folder with Visual Studio Code? Open with `code`

```

在编辑器内部，打开 `src/extension.ts` 并按下 `F5`，或者按下 `Ctrl + Shift + P` 打开命令面板并运行命令 `Debug: Start Debugging`，这将在一个新的调试窗口 **Extension Development Host** 运行插件。

<!-- Inside the editor, open `src/extension.ts` and press `kb(workbench.action.debug.start)` or run the command **Debug: Start Debugging** from the Command Palette (`kb(workbench.action.showCommands)`). This will compile and run the extension in a new **Extension Development Host** window. -->

在新窗口的命令面板中运行 **Hello World** 命令：
<!-- Run the **Hello World** command from the Command Palette (`kb(workbench.action.showCommands)`) in the new window: -->

<video loop muted playsinline controls title="Launch your first VS Code extension video">
  <source src="/vscode-extension/launch.mp4" type="video/mp4">
</video>

如果你看到 `Hello World from HelloWorld` 提示在右下角显示，那么你成功了！
<!-- You should see the `Hello World from HelloWorld!` notification showing up. Success! -->

如果你没有在新窗口的命令面板中看到 **Hello World** 命令，检查 `package.json` 并确认 `engines.vscode` 的版本和你已安装的 VS Code 版本是兼容的。
<!-- If you aren't able to see the **Hello World** command in the debug window, check the `package.json` file and make sure that `engines.vscode` version is compatible with the installed version of VS Code. -->

## 插件开发
<!-- ## Developing the extension -->

我们修改以下消息：
<!-- Let's make a change to the message: -->

1. 将 `extension.ts` 文件中的 **Hello World from HelloWorld!** 改为 **Hello VS Code**。
<!-- 1. Change the message from "Hello World from HelloWorld!" to "Hello VS Code" in `extension.ts`. -->
2. 运行 **Developer: Reload Window**。
<!-- 1. Run **Developer: Reload Window** in the new window. -->
3. 再一次运行 **Hello World** 命令。
<!-- 1. Run the command **Hello World** again. -->

你会看到修改后的信息已经显示。
<!-- You should see the updated message showing up. -->

<video loop muted playsinline controls title="Reload VS Code extension video">
  <source src="/vscode-extension/reload.mp4" type="video/mp4">
</video>

你可以尝试一下：
<!-- Here are some ideas for things for you to try: -->

- 在命令面板中，赋予 **Hello World** 命令一个新的名字。
<!-- - Give the **Hello World** command a new name in the Command Palette. -->
- 在 [contribute 配置项](/documents/vscode-extension-doc/references/contribution-points/) 中提供一个新的命令，在信息提示中显示当前时间。Contribute 配置项是在 [插件声明文件 `package.json`](/documents/vscode-extension-doc/references/extension-manifest/) 中编写的静态配置，以扩展 VS Code 的功能，例如添加命令、配置菜单，或者是为你的插件添加键位绑定。

<!-- - [Contribute](/api/references/contribution-points) another command that displays current time in an information message. Contribution points are static declarations you make in the `package.json` [Extension Manifest](/api/references/extension-manifest) to extend VS Code, such as adding commands, menus, or keybindings to your extension. -->

- 使用其它 [VS Code API](/documents/vscode-extension-doc/references/vscode-api/) 替换 `vscode.window.showInformationMessage`，来显示一个警告消息。
<!-- - Replace the `vscode.window.showInformationMessage` with another [VS Code API](/api/references/vscode-api) call to show a warning message. -->

## 调试插件
<!-- ## Debugging the extension -->

VS Code 内置的调试功能让插件调试工作变得十分简单。你可以点击一行代码左侧的位置来设置断点，VS Code 会激活断点。你可以在编辑器或左侧的**运行和调试 Run and Debug**区域的每个变量上悬停来查看变量的值。你可以在调试控制台中调试表达式。

<!-- VS Code's built-in debugging functionality makes it easy to debug extensions. Set a breakpoint by clicking the gutter next to a line, and VS Code will hit the breakpoint. You can hover over variables in the editor or use the **Run and Debug** view in the left to check a variable's value. The Debug Console allows you to evaluate expressions. -->

<video loop="" muted="" playsinline="" controls="" title="Launch your first VS Code extension video" jm_neat="1294592001">
  <source src="/vscode-extension/debug.mp4" type="video/mp4">
</video>

你可以在 [Node.js 调试主题](https://code.visualstudio.com/docs/nodejs/nodejs-debugging) 中查看更多关于在 VS Code 中调试 Node.js 程序的内容。
<!-- You can learn more about debugging Node.js apps in VS Code in the [Node.js Debugging Topic](/docs/nodejs/nodejs-debugging). -->

## 接下来
<!-- ## Next steps -->

在下一篇文档[插件结构解析](/documents/vscode-extension-doc/get-started/extension-anatomy/)中，我们会走近 `Hello World` 例子的源代码，并为你解释其中的核心概念。
<!-- In the next topic, [Extension Anatomy](/documents/vscode-extension-doc/get-started/extension-anatomy/), we'll take a closer look at the source code of the `Hello World` sample and explain key concepts. -->

你可以在 [https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample) 中找到本文档中的源代码。而[插件指南](/documents/vscode-extension-doc/extension-guides/overview/)中包含了其它的示例，讲解了很多包含 VS Code 或者是 contribution 配置项的不同示例，它们均遵循我们在 [用户体验指南](/documents/vscode-extension-doc/ux-guidelines/overview/) 中的设计建议。
<!-- You can find the source code of this tutorial at: [https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample). The [Extension Guides](/documents/vscode-extension-doc/extension-guides/overview/) topic contains other samples, each illustrating a different VS Code API or Contribution Point, and following the recommendations in our [UX Guidelines](/api/ux-guidelines/overview). -->

### 使用 JavaScript
<!-- ### Using JavaScript -->

在这篇指南中，我们主要描述如何使用 TypeScript 来构建 VS Code 插件，因为我们相信 TypeScript 会为开发者提供最佳的开发体验。然而如果你更喜欢 JavaScript，你仍然可以参考这个例子 [helloworld-minimal-sample](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-minimal-sample)。
<!-- In this guide, we mainly describe how to develop VS Code extension with TypeScript because we believe TypeScript offers the best experience for developing VS Code extensions. However, if you prefer JavaScript, you can still follow along using [helloworld-minimal-sample](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-minimal-sample). -->

### 用户体验指南
<!-- ### UX Guidelines -->

看到这里，相信你对插件有一个初步的了解。现在刚好适合重新向你介绍[用户体验指南](/documents/vscode-extension-doc/ux-guidelines/overview/)。依照用户体验指南，你可以参考 VS Code 的最佳实践，来设计你的插件的用户界面。

<!-- This is also a good time to review our [UX Guidelines](/api/ux-guidelines/overview) so you can start designing your extension user interface to follow the VS Code best practices. -->
