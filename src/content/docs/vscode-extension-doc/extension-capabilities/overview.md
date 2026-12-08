---
title: '插件功能概览'
slug: 'vscode-extension-doc/extension-capabilities/overview'
---

VS Code 提供了多种可以使用插件来扩展它的功能的方法。插件开发的工作有时候会因为找不到正确的 [Contribution 配置项](/documents/vscode-extension-doc/references/contribution-points/)或是 [VS Code API](/documents/vscode-extension-doc/references/vscode-api/) 而变得特别困难。这篇文档将插件功能划分为如下几类：
<!-- Visual Studio Code offers many ways for extensions to extend its capabilities. It can sometimes be hard to find the right [Contribution Points](/api/references/contribution-points) and [VS Code API](/api/references/vscode-api) to use. This topic splits extension capabilities into a few categories. Each category describes: -->

- 一些你的插件可能会用到的功能
<!-- - Some functionalities your extension could use -->
- 为这些功能链接到各自详细的页面
<!-- - Links to more detailed topics for using these functionalities -->
- 一些插件的创意
<!-- - A few extension ideas -->

然而，我们也对扩展进行了[限制](#Restrictions)，以确保VS代码的稳定性和性能。例如，扩展无法访问VS Code UI的DOM。

<!-- However, we also impose [restrictions](#restrictions) upon extensions to ensure the stability and performance of VS Code. For example, extensions cannot access the DOM of VS Code UI. -->

## 公共功能
<!-- ## Common Capabilities -->
[公共功能](/documents/vscode-extension-doc/extension-capabilities/common-capabilities/) 是你在任何插件中都能用到的核心功能。
<!-- [Common Capabilities](/documents/vscode-extension-doc/extension-capabilities/common-capabilities/) are core pieces of functionality that you can use in any extension. -->

这些功能大致包含：
<!-- Some of these capabilities include: -->

- 注册命令、配置、键位绑定、右键菜单。
<!-- - Registering commands, configurations, keybindings, or context menu items. -->
- 存储工作区或全局数据。
<!-- - Storing workspace or global data. -->
- 显示提示信息。
<!-- - Displaying notification messages. -->
- 使用输入提示帮助用户进行输入。
<!-- - Using Quick Pick to collect user input. -->
- 打开文件选择窗口来让用户打开文件或打开文件夹。
<!-- - Open the system file picker to let users select files or folders. -->
- 使用进度 API 来示意一个长时间运行的活动。
<!-- - Use the Progress API to indicate long-running operations. -->

## 主题

[主题](/documents/vscode-extension-doc/extension-capabilities/theming/) 决定了 VS Code 的外观，包含编辑器中的代码颜色以及 VS Code 用户界面的颜色。如果你想要让 VS Code 显示炫酷的编码界面，或者是显示一个只有黑白灰的极简的工作区，那么你会需要主题的。
<!-- [Theming](/documents/vscode-extension-doc/extension-capabilities/theming/) controls the look of VS Code, both the colors of source code in the editor and the colors of the VS Code UI. If you've ever wanted to make it look like you're coding the Matrix by making VS Code different shades of green, or just wanted to create the ultimate, minimalist grayscale workspace, then themes are for you. -->

**开发建议**
<!-- **Extension Ideas** -->

- 改变源代码的颜色。
<!-- - Change colors of your source code. -->
- 改变 VS Code 用户界面的颜色。
<!-- - Change colors of the VS Code UI. -->
- 将其它编辑器的主题移植到 VS Code。
<!-- - Port an existing TextMate theme to VS Code. -->
- 添加定制的文件图标。
<!-- - Add custom file icons. -->

## 声明式语言功能
<!-- ## Declarative Language Features -->

[声明式语言功能](/documents/vscode-extension-doc/language-extensions/overview/#declarative-language-features) 为编程语言提供了基础的文本编辑支持，例如括号匹配、自动缩进和语法高亮。这是用声明的方式来实现的，不需要写任何的代码。对于一些高级的语言特性，例如代码智能补全和代码调试，你可以查阅 [变成语言特性](#programmatic-language-features)。

<!-- [Declarative Language Features](/api/language-extensions/overview#declarative-language-features) adds basic text editing support for a programming language such as bracket matching, auto-indentation and syntax highlighting. This is done declaratively, without writing any code. For more advanced language features, like IntelliSense or debugging, see [Programmatic Language Features](#programmatic-language-features). -->

**开发建议**
<!-- **Extension Ideas** -->

- 将公共的 JavaScript 代码块导入插件。
<!-- - Bundle common JavaScript snippets into an extension. -->
- 将一个新的编程语言告知 VS Code。
<!-- - Tell VS Code about a new programming language. -->
- 添加或替换一个编程语言的语法。
<!-- - Add or replace the grammar for a programming language. -->
- 使用语法注入功能扩展一个已存在的语法。
<!-- - Extend an existing grammar with grammar injections. -->
- 将其它编辑器的语法移植到 VS Code 中。
<!-- - Port an existing TextMate grammar to VS Code. -->

## 编程语言特性 {#programmatic-language-features}
<!-- ## Programmatic Language Features -->

[编程语言特性](/documents/vscode-extension-doc/language-extensions/overview/#programmatic-language-features) 为 VS Code 添加了丰富的支持，例如鼠标悬停提示、转到定义、诊断报错、智能补全、CodeLens 功能等。这些语言特性通过 [`vscode.languages.*`](/documents/vscode-extension-doc/references/vscode-api/#languages) 接口提供。一个插件可以直接使用这些 API，或者是编写一个语言服务，通过 [语言服务库](https://github.com/microsoft/vscode-languageserver-node) 将其适配到 VS Code 中。
<!-- [Programmatic Language Features](/documents/vscode-extension-doc/language-extensions/overview/#programmatic-language-features) add rich programming language support such as Hovers, Go to Definition, diagnostic errors, IntelliSense and CodeLens. These language features are exposed through the [`vscode.languages.*`](/api/references/vscode-api#languages) API. An extension can either use these API directly, or write a Language Server and adapt it to VS Code using the VS Code [Language Server library](https://github.com/microsoft/vscode-languageserver-node). -->

虽然我们提供了一整个 [语言特性的清单](/documents/vscode-extension-doc/language-extensions/programmatic-language-features/)，以及它们的使用方法，但你不必循规蹈矩，没有任何事情可以阻拦你的创意。举个例子，CodeLens 和鼠标悬停提示是提供行内提示的绝佳方法，而诊断错误可以用于突出显示拼写或编码风格的错误。
<!-- Although we provide a listing of [language features](/api/language-extensions/programmatic-language-features) and their intended usage, nothing prevents you from using these API creatively. For example, CodeLens and Hovers are a great way to present additional information inline, while diagnostic errors can be used to highlight spelling or code style errors. -->

**开发建议**
<!-- **Extension Ideas** -->

- 鼠标悬停显示一个 API 的用法。
<!-- - Add hovers that show sample usage of an API. -->
- 使用诊断功能来报告代码的拼写错误或是代码风格问题。
<!-- - Report spelling or linter errors in source code using diagnostics. -->
- 为 HTML 注册一个新的格式化程序。
<!-- - Register a new code formatter for HTML. -->
- 提供丰富的、具有上下文感知的代码补全功能。
<!-- - Provide rich, context-aware IntelliSense. -->
- 添加目录结构、编辑器顶部的面包屑和大纲支持。
<!-- - Add folding, breadcrumbs and outline support for a language. -->

## 工作区插件
<!-- ## Workbench Extensions -->

[工作区插件](/documents/vscode-extension-doc/extension-capabilities/extending-workbench/) 扩展了 VS Code 的工作区的用户界面。你可以为文件浏览器添加一个新的右键菜单项，或者是使用 VS Code 的 [树形结构视图](/documents/vscode-extension-doc/extension-guides/tree-view/) 接口来创建一个自定义的文件浏览器。如果你的插件需要高度定制用户界面，你可以使用标准的 HTML、CSS、JavaScript，通过 [Webview 接口](/documents/vscode-extension-doc/extension-guides/webview/) 来创建你的文档或者是用户界面。

<!-- [Workbench Extensions](/documents/vscode-extension-doc/extension-capabilities/extending-workbench/) extend the VS Code Workbench UI. Add new right-click actions to the File Explorer, or even build a custom explorer using VS Code's [TreeView](/api/extension-guides/tree-view) API. And if your extension needs a fully customized user interface, use the [Webview API](/api/extension-guides/webview) to build your own document preview or UI using standard HTML, CSS, and JavaScript. -->

**开发建议**
<!-- **Extension Ideas** -->

- 为文件浏览器添加自定义的右键菜单。
<!-- - Add custom context menu actions to the File Explorer. -->
- 在侧边栏创建一个可交互的树形视图。
<!-- - Create a new, interactive TreeView in the Side Bar. -->
- 定义一个活动条视图。
<!-- - Define a new Activity Bar view. -->
- 在状态栏中显示信息。
<!-- - Show new information in the Status Bar. -->
- 使用 `WebView` 接口渲染一个自定义页面。
<!-- - Render custom content using the `WebView` API. -->
- 提供代码版本控制能力（SVN、Git）。
<!-- - Contribute Source Control providers. -->

## 调试
<!-- ## Debugging -->

[调试插件](/documents/vscode-extension-doc/extension-guides/debugger-extension/)可以链接到 VS Code 的调试界面，来增强 VS Code 的[调试](https://code.visualstudio.com/docs/editor/debugging)功能。

<!-- You can take advantage of VS Code's [Debugging](/docs/editor/debugging) functionality by writing [Debugger Extensions](/api/extension-guides/debugger-extension) that connect VS Code's debugging UI to a specific debugger or runtime. -->

**开发建议**
<!-- **Extension Ideas** -->

- 通过 [调试适配器实现](https://microsoft.github.io/debug-adapter-protocol/implementors/adapters/) 将 VS Code 的调试界面链接到一个调试器或运行时。
<!-- - Connect VS Code's debugging UI to a debugger or runtime by contributing a [Debug Adapter implementation](https://microsoft.github.io/debug-adapter-protocol/implementors/adapters/). -->
- 将一个调试插件指定为一个语言的支持插件。
<!-- - Specify the languages supported by a debugger extension. -->
- 为调试配置属性提供智能感知和鼠标悬停提示。
<!-- - Provide rich IntelliSense and hover information for the debug configuration attributes used by the debugger. -->
- 提供调试配置的代码片段。
<!-- - Provide debug configuration snippets. -->

另一方面，VS Code 同样提供了一系列的 [调试插件 API](/documents/vscode-extension-doc/references/vscode-api/#debug)，使用这些 API 可以在 VS Code 调试器上实现任何与调试相关的功能，来实现用户的自动化调试体验。
<!-- On the other hand, VS Code also offers a set of [Debug Extension API](/api/references/vscode-api#debug), with which you can implement debug-related functionality on top of any VS Code debugger, in order to automate users' debugging experience. -->

**开发建议**
<!-- **Extension Ideas** -->

- 根据动态创建的调试配置启动调试会话。
<!-- - Start debug sessions based on dynamically created debug configurations. -->
- 跟踪调试会话的生命周期。
<!-- - Track the lifecycle of debug sessions. -->
- 用编程的方式创建和管理断点。
<!-- - Create and manage breakpoints programmatically. -->

<!-- Add below content back after writing ./extending-core-functionalities.md  -->
<!-- ## Core Extensions

[Core Extensions](/documents/vscode-extension-doc/extension-capabilities/extending-core-functionalities/) are for very advanced users. These let you build a custom back end for many of VS Code's low-level functionality. For example, the `FileSystem` API can be used to support working with files over FTP or other protocols. Core extensions typically work transparently from a user's point of view.

**Extension Ideas**

- Add support for working with remote files over FTP or SFTP.
- Register new source control provider, such as Mercurial.
- Implement a custom file search provider. -->

## 用户体验指南
<!-- ## UX Guidelines -->

请参考 [用户体验指南](/documents/vscode-extension-doc/ux-guidelines/overview/)，这有助于你的插件更适配 VS Code 的用户界面。同样你也可以学习到更适配 VS Code 用户界面和工作流的最佳实践。
<!-- To help make your extension fit seamlessly into the VS Code user interface, refer to the [UX Guidelines](/api/ux-guidelines/overview), where you'll learn the best practices for creating extension UI and conventions for following the preferred VS Code workflows. -->

## 限制 {#Restrictions}
<!-- ## Restrictions -->

我们同样对插件做了一些限制，以下是具体的限制以及目的。
<!-- There are certain restrictions we impose upon extensions. Here are the restrictions and their purposes. -->

### 不支持 DOM 操作
<!-- ### No DOM Access -->

插件没有任何修改 VS Code 用户界面的权限，你**不可以**通过插件来修改 VS Code 的用户界面的任何 CSS 和 HTML。

<!-- Extensions have no access to the DOM of VS Code UI. You **cannot** write an extension that applies custom CSS to VS Code or adds an HTML element to VS Code UI. -->

在 VS Code 的不断迭代中，我们不断尝试优化底层 web 技术的应用，来为用户提供一个高可用性、高响应性的编辑器。随着技术的发展，我们将不断提升对 DOM 的使用程度。为了确保插件不会干扰 VS Code 的稳定性，同样为了确保我们可以在不破坏现有插件的情况下继续改进 VS Code 对 DOM 的应用，我们将插件放在[插件宿主](/documents/vscode-extension-doc/advanced-topics/extension-host/)中运行，并阻止插件直接访问 DOM。
<!-- At VS Code, we're continually trying to optimize use of the underlying web technologies to deliver an always available, highly responsive editor and we will continue to tune our use of the DOM as these technologies and our product evolve. To ensure that extensions cannot interfere with the stability and performance of VS Code, and that we can continue to improve the DOM of VS Code without breaking existing extensions, we run extensions in an [Extension Host](/api/advanced-topics/extension-host) process and prevent direct access to the DOM. -->

### 不支持自定义 CSS
<!-- ### No custom style sheets -->

自定义的 CSS 会作用于 DOM 结构。我们认为这些应该是内部提供的，因此并没有文档。出于为了能更好地扩展、重构或是改进 VS Code，我们保留了修改用户界面的能力。任何自定义的 CSS 都可能破坏现有的界面样式，导致破坏用户体验。

<!-- A custom style sheet provided by users or extensions would work against the DOM structure and class names. These are not documented as we consider them internal. To evolve, refactor, or improve VS Code, we need the freedom to make changes to the user interface. Any change to the DOM can break existing custom style sheets, resulting in frustration for style sheet providers and a bad user experience with UI glitches coming from the broken style sheet. -->

VS Code 想要提供一个精心设计的，支持用户界面定制的插件 API。API 应该拥有它的文档，并带有对应的工具和示例，同样需要在未来发布的 VS Code 版本中保证稳定性。

<!-- Instead, VS Code aims to provide a well-designed extension API supporting UI customizations. The API is documented, comes with tooling and samples, and is kept stable across all upcoming releases of VS Code. -->
