---
title: '插件 API 简介'
slug: 'vscode-extension-doc/overview'
---

VS Code 在设计之初就考虑到了插件。从 UI 设计到编辑体验，几乎 VS Code 每一部分都可以通过插件来定制或是加强。实际上，VS Code 很多核心的特性都是由[插件](https://github.com/microsoft/vscode/tree/main/extensions)的形式来构成的，并且它们都使用了相同的插件 API。

<!-- Visual Studio Code is built with extensibility in mind. From the UI to the editing experience, almost every part of VS Code can be customized and enhanced through the Extension API. In fact, many core features of VS Code are built as [extensions](https://github.com/microsoft/vscode/tree/main/extensions) and use the same Extension API. -->

这个文档介绍了：
<!-- This documentation describes: -->

* 如何构建、运行、调试、测试和发布一个插件；
<!-- * How to build, run, debug, test, and publish an extension -->
* 如何使用 VS Code 的丰富的插件 API；
<!-- * How to take advantage of VS Code's rich Extension API -->
* 如何找到 [指南](/documents/vscode-extension-doc/extension-guides/overview/) 和 [代码示例](https://github.com/microsoft/vscode-extension-samples) 来帮助你开始开发；
<!-- * Where to find [guides](https://code.visualstudio.com/api/extension-guides/overview) and [code samples](https://github.com/microsoft/vscode-extension-samples) to help get you started -->
* 最佳实践：跟随我们的 [用户体验指南](/documents/vscode-extension-doc/ux-guidelines/overview/)；
<!-- * Following our [UX guidelines](/api/ux-guidelines/overview) for best practices -->

你可以在 [Microsoft/vscode-extension-samples](https://github.com/microsoft/vscode-extension-samples) 找到代码示例。
<!-- Code samples are available at [Microsoft/vscode-extension-samples](https://github.com/microsoft/vscode-extension-samples). -->

如果你正在寻找已发布的插件，可以查看 [VS Code 插件市场](https://marketplace.visualstudio.com/vscode)。
<!-- If you are looking for published extensions, head to the [VS Code Extension Marketplace](https://marketplace.visualstudio.com/vscode). -->

## 插件可以做什么
<!-- ## What can extensions do? -->

这里是一些例子，向你展示了你可以用插件 API 来做哪些事：
<!-- Here are some examples of what you can achieve with the Extension API: -->

* 使用颜色或图标主题来改变 VS Code 的外观 - [主题](/documents/vscode-extension-doc/extension-capabilities/theming/)。
<!-- * Change the look of VS Code with a color or file icon theme - [Theming](/api/extension-capabilities/theming) -->
* 在用户界面上添加定制的组件或视图 - [工作区插件](/documents/vscode-extension-doc/extension-capabilities/extending-workbench/)。
<!-- * Add custom components & views in the UI - [Extending the Workbench](/api/extension-capabilities/extending-workbench) -->
* 创建一个 Webview 来展示一个使用 HTML/CSS/JS 开发的页面 - [Webview 指南](/documents/vscode-extension-doc/extension-guides/webview/)。
<!-- * Create a Webview to display a custom webpage built with HTML/CSS/JS - [Webview Guide](/api/extension-guides/webview) -->
* 对一个编程语言提供支持 - [语言插件概览](/documents/vscode-extension-doc/language-extensions/overview/)
<!-- * Support a new programming language - [Language Extensions Overview](/api/language-extensions/overview) -->
* 对一个特定的运行时提供调试支持 - [调试器插件指南](/documents/vscode-extension-doc/extension-guides/debugger-extension/)。
<!-- * Support debugging a specific runtime - [Debugger Extension Guide](/api/extension-guides/debugger-extension) -->

如果你想要对插件 API 有一个大致的概念，可以参考 [插件功能概述](/documents/vscode-extension-doc/extension-capabilities/overview/)。[插件指南](/documents/vscode-extension-doc/extension-guides/overview/) 同样包含了一个代码示例的列表和指南，举例说明了插件 API 的各种用法。

<!-- If you'd like to have a more comprehensive overview of the Extension API, refer to the [Extension Capabilities Overview](/api/extension-capabilities/overview) page. [Extension Guides Overview](/documents/vscode-extension-doc/extension-guides/overview/) also includes a list of code samples and guides that illustrate various Extension API usage. -->

## 如何构建插件？
<!-- ## How to build extensions? -->

构建一个好的插件程序可能需要花费大量的时间和精力。下面是一些可能会对你有帮助的文档：

<!-- Building a good extension can take a lot of time and effort. Here is what each section of the API docs can help you with: -->
* **起步** 通过构建一个 [Hello World](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample) 的例子来讲解插件的基本概念。

<!-- * **Get Started** teaches fundamental concepts for building extensions with the [Hello World](https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample) sample. -->

* **插件功能** 将 VS Code 众多繁杂的 API 分门别类为一个个的小类，并为你提供更详细的概括。
<!-- * **Extension Capabilities** dissects VS Code's vast API into smaller categories and points you to more detailed topics. -->

* **插件指南** 包含指南和代码示例，解释了 VS Code 插件 API 的具体用法。
<!-- * **Extension Guides** includes guides and code samples that explain specific usages of VS Code Extension API. -->

* **用户体验指南** 展示了使用插件来提供良好用户体验的最佳实践。
<!-- * **UX Guidelines** showcases best practices for providing a great user experience in an extension. -->
* **语言插件** 展示了如何使用指南和代码示例为编程语言提供支持。
<!-- * **Language Extensions** illustrates how to add support for a programming language with guides and code samples. -->
* **测试和发布** 包含了插件开发的深入指南，例如 [插件的测试](/documents/vscode-extension-doc/working-with-extensions/testing-extension/) 和 [插件的发布](/documents/vscode-extension-doc/working-with-extensions/publishing-extension/) 插件。

<!-- * **Testing and Publishing** includes in-depth guides on various extension development topics, such as [testing](/api/working-with-extensions/testing-extension) and [publishing](/api/working-with-extensions/publishing-extension) extensions. -->

* **高级** 解释了一些高级的概念，例如 [插件宿主](/documents/vscode-extension-doc/advanced-topics/extension-host/)、[支持远程开发和 Github Codespaces](/documents/vscode-extension-doc/advanced-topics/remote-extensions/) 和 [实验性 API](/documents/vscode-extension-doc/advanced-topics/using-proposed-api/)。
<!-- * **Advanced Topics** explains advanced concepts such as [Extension Host](/api/advanced-topics/extension-host), [Supporting Remote Development and GitHub Codespaces](/api/advanced-topics/remote-extensions), and [Proposed API](/api/advanced-topics/using-proposed-api). -->
* **参考** 包含了 [VS Code API](/documents/vscode-extension-doc/references/vscode-api/)、[Contribution 配置项](/documents/vscode-extension-doc/references/contribution-points/)和其它主题的详细的参考。
<!-- * **References** contains exhaustive references for the [VS Code API](/api/references/vscode-api), [Contribution Points](/api/references/contribution-points), and many other topics. -->

## What's new?

VS Code 按每个月一次的节奏更新，同样地，插件 API 也会更新。新特性和新 API 每个月都会更新，这样 VS Code 的插件功能每个月都会变得更强大。
<!-- VS Code updates on a monthly cadence, and that applies to the Extension API as well. New features and APIs become available every month to increase the power and scope of VS Code extensions. -->

想要了解插件 API 的最新情况，你可以查看月度发布说明，其中有专门的章节，涵盖了：
<!-- To stay current with the Extension API, you can review the monthly release notes, which have dedicated sections covering: -->

* [插件开发](https://code.visualstudio.com/updates#_extension-authoring) - 最新发布的版本中有哪些新的可用的插件 API。
<!-- * [Extension authoring](https://code.visualstudio.com/updates#_extension-authoring) - Learn what new extension APIs are available in the latest release. -->

* [实验性 API](https://code.visualstudio.com/updates#_proposed-extension-apis) - 查看即将到来的实验性 API 并给予反馈。
<!-- * [Proposed extension APIs](https://code.visualstudio.com/updates#_proposed-extension-apis) - Review and give feedback on upcoming proposed APIs. -->

## 寻求帮助
<!-- ## Looking for help -->

如果你在插件开发的过程中需要帮助，你可以尝试在下面的平台或网站中提出问题：
<!-- If you have questions for extension development, try asking on: -->

* [VS Code Discussions](https://github.com/microsoft/vscode-discussions)：在 Github 上讨论 VS Code 插件的社区，你可以在上面提问、帮助别人或者寻找答案。
<!-- * [VS Code Discussions](https://github.com/microsoft/vscode-discussions): GitHub community to discuss VS Code's extension platform, ask questions, help other members of the community, and get answers. -->
* [Stack Overflow](https://stackoverflow.com/questions/tagged/vscode-extensions)：在这里，有成千上万个带有“vscode 插件”标签的问题，并且超过半数已经得到解答。在上面查找或提出你的问题，或者是帮助其它同样在学习 VS Code 插件开发的人解决问题！
<!-- * [Stack Overflow](https://stackoverflow.com/questions/tagged/vscode-extensions): There are [thousands of questions](https://stackoverflow.com/questions/tagged/vscode-extensions) tagged `vscode-extensions`, and over half of them already have answers. Search for your issue, ask questions, or help your fellow developers by answering VS Code extension development questions! -->
* [VS Code 开发者 Slack](https://vscode-dev-community.slack.com)：公共的聊天室，VS Code 开发组成员经常参加讨论。
<!-- * [VS Code Dev Slack](https://vscode-dev-community.slack.com): Public chatroom for extension developers. VS Code team members often join in the conversations. -->

如果想要向文档提出反馈，你可以在 [Microsoft/vscode-docs](https://github.com/microsoft/vscode-docs/issues) 提一个工单。如果你有关于插件的问题得不到答案，或者是你发现 VS Code 插件 API 存在问题，请在 [Microsoft/vscode](https://github.com/microsoft/vscode/issues) 提工单。
<!-- To provide feedback on the documentation, create new issues at [Microsoft/vscode-docs](https://github.com/microsoft/vscode-docs/issues).
If you have extension questions that you cannot find an answer for, or issues with the VS Code Extension API, please open new issues at [Microsoft/vscode](https://github.com/microsoft/vscode/issues). -->

> 译者：如果这个中文文档存在问题，或者是你发现了翻译问题，请在对应的页面上点击 “在 Github/Gitee 上编辑”，来向我们提交 Pull Request.
