---
title: '主题'
slug: 'vscode-extension-doc/extension-capabilities/theming'
---

在 VS Code 中，有 3 种主题：
<!-- In Visual Studio Code, there are three types of themes: -->

- **颜色主题**：一组用户界面标识符和文本标识符到颜色的映射。颜色主题允许你将用户界面和字体颜色修改为你偏爱的颜色。
<!-- - **Color Theme**: A mapping from both UI Component Identifier and Text Token Identifier to colors. Color theme allows you to apply your favorite colors to both VS Code UI Components and the text in the editor. -->
- **文件图标主题**：一组文件类型/文件名到图片的映射。文件图标在 VS Code 的用户界面的各种位置显示，例如文件浏览器、快速启动列表、编辑器标签栏。
<!-- - **File Icon Theme**: A mapping from file type / file name to images. File icons are displayed across the VS Code UI in places such as File Explorer, Quick Open List, and Editor Tab. -->
- **软件图标主题**：一组在 VS Code 软件界面上的图标，例如侧边栏、活动栏、状态栏、编辑器边框等。
<!-- - **Product Icon Theme**: A set of icons used throughout the UI, from the Side bar, the Activity bar, status bar to the editor glyph margin. -->

## 颜色主题
<!-- ## Color Theme -->

![color-theme](/uploads/documents/vscode-extension-doc/extension-capabilities/theming/color-theme.png)

如图所示，颜色主题定义了用户界面及编辑器上的高亮显示的颜色：
<!-- As you can see in the illustration, Color Theme defines colors for UI components as well as for highlighting in the editor: -->

- `colors` 定义了用户界面元素上的颜色。
<!-- - The `colors` mapping that controls colors for UI Components. -->
- `tokenColors` 定义了编辑器中的颜色和样式。[语法高亮指南](/documents/vscode-extension-doc/language-extensions/syntax-highlight-guide/) 中对此有详细解释。
<!-- - The `tokenColors` define the color and styles for highlighting in the editor. The [Syntax Highlight guide](/api/language-extensions/syntax-highlight-guide) has more information on that topic. -->
- `semanticTokenColors` 映射和 `semanticHighlighting` 配置项相同，它们都可以增强编辑器中的高亮效果。[语义高亮指南](/documents/vscode-extension-doc/language-extensions/semantic-highlight-guide/) 中有相关的 API。
<!-- - The `semanticTokenColors` mappings as well as the `semanticHighlighting` setting allow to enhance the highlighting in the editor. The [Semantic Highlight guide](/api/language-extensions/semantic-highlight-guide) explains the APIs related to that. -->

我们的其它两篇[颜色主题指南](/documents/vscode-extension-doc/extension-guides/color-theme/) 和 [颜色主题示例](https://github.com/microsoft/vscode-extension-samples/tree/main/theme-sample) 向你展示了如何创建一个主题。
<!-- We have a [Color Theme guide](/api/extension-guides/color-theme) and a [Color Theme sample](https://github.com/microsoft/vscode-extension-samples/tree/main/theme-sample) that illustrates how to create a theme. -->

## 文件图标主题
<!-- ## File Icon Theme -->

文件图标主题为你提供了如下能力：
<!-- File icon themes allow you to: -->

- 创建一个 去重的文件图标标识符 到 图片或字体图标 的映射。
<!-- - Create a mapping from unique file icon identifiers to images or font icons. -->
- 通过文件名或文件语言类型，将文件与这些唯一的文件图标标识符相关联。
<!-- - Associate files to these unique file icon identifiers by filenames or file language types. -->

[文件图标指南](/documents/vscode-extension-doc/extension-guides/file-icon-theme/) 中讨论了如何创建一个文件图标主题。
<!-- The [File Icon Theme guide](/api/extension-guides/file-icon-theme) discusses how to create a File Icon Theme. -->
![file-icon-theme](/uploads/documents/vscode-extension-doc/extension-capabilities/theming/file-icon-theme.png)

## 软件图标主题
<!-- ## Product Icon Theme -->

软件图标主题让你可以：
<!-- Product icon themes allow you to: -->

重新定义工作区上的内建图标。例如，过滤器操作按钮、视图图标、状态栏中的图标、断点、树形文件结构和编辑器中的折叠图标等。

<!-- Redefine all the built-in icons used in the workbench. Examples are the icons in filter action buttons and view icons, in the status bar, breakpoints and the folding icons in trees and the editor. -->

[软件图标指南](/documents/vscode-extension-doc/extension-guides/product-icon-theme/) 中讨论了如何创建一个软件图标主题。
<!-- The [Product Icon Theme guide](/api/extension-guides/product-icon-theme) discusses how to create a Product Icon Theme. -->
