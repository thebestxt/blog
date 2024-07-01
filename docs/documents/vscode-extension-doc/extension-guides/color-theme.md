---
# DO NOT TOUCH — Managed by doc writer
ContentId: 113b458a-3692-4ccf-a181-048bd572a120
DateApproved: 06/05/2024

# Summarize the whole topic in less than 300 characters for SEO purpose
MetaDescription: A guide to creating Color Theme in Visual Studio Code
---

# 颜色主题

在 VS Code 中，可见的颜色可以分为两类：
<!-- Colors visible in the Visual Studio Code user interface fall in two categories: -->

- 工作区颜色，包括视图和编辑器中的颜色，以及活动栏和状态栏的颜色。你可以在 [主题颜色参考](/docs/documents/vscode-extension-doc/references/theme-color) 中查询这些颜色的完整列表。
<!-- - Workbench colors used in views and editors, from the Activity Bar to the Status Bar. A complete list of all these colors can be found in the [theme color reference](/api/references/theme-color). -->
- 语法颜色和样式，主要是编辑器中代码的颜色。这些颜色的主题化方式有所不同，因为 VS Code 的代码主题中，着色方式基于 TextMate 语法和 TextMate 主题，同时融入了语义令牌（semantic tokens）的概念。
<!-- - Syntax colors and styles used for source code in the editor. The theming of these colors is different as syntax colorization is based on TextMate grammars and TextMate themes as well as semantic tokens. -->

本篇指南会包含不同的方式，来让你可以更方便美观地定制你的主题。
<!-- This guide will cover the different ways in which you can create themes. -->

## 工作区颜色
<!-- ## Workbench colors -->

最简单的创建工作区颜色主题的方式是，打开一个已有的颜色主题，然后修改它。首先选择你想要修改的颜色主题，然后打开你的 [设置](https://code.visualstudio.com/docs/getstarted/settings)，找到 `workbench.colorCustomizations` 设置项。修改后保存设置文件，你的修改会实时反映在 VS Code 的界面上。
<!-- The easiest way to create a new workbench color theme is to start with an existing color theme and customize it. First switch to the color theme that you want to modify, then open your [settings](/docs/getstarted/settings) and make changes to the `workbench.colorCustomizations` setting. Changes are applied live to your VS Code instance. -->

下面的示例会改变标题栏的颜色：
<!-- The following, for example, would change the color of the title bar: -->

```json
{
  "workbench.colorCustomizations": {
    "titleBar.activeBackground": "#ff0000"
  }
}
```
你可以在 [颜色参考](/docs/documents/vscode-extension-doc/references/theme-color) 中找到完整的可以主题化的颜色。
<!-- A complete list of all themable colors can be found in the [color reference](/api/references/theme-color). -->

## 语法颜色
<!-- ## Syntax colors -->

有两种可以配置语法颜色的方式。你可以参考一个已有的 TextMate 主题（后缀名为 `.thTheme` 的文件），或者是创建你自己的主题规则。最简单的方法是打开一个已有的主题再加以修改，就像在介绍工作区颜色时介绍过的那样。

<!-- For syntax highlighting colors, there are two approaches. You can reference an existing TextMate theme (`.tmTheme` file) from the community, or you can create your own theming rules. The easiest way is to start with an existing theme and customize it, much like in the workbench colors section above. -->

首先打开要定制的颜色主题，然后修改 `editor.tokenColorCustomizations` [设置项](https://code.visualstudio.com/docs/getstarted/settings)。修改后保存设置文件，你的修改会立即生效，不需要刷新或重启 VS Code。

<!-- First switch to the color theme to customize and use the `editor.tokenColorCustomizations` [settings](/docs/getstarted/settings). Changes are applied live to your VS Code instance and no refreshing or reloading is necessary. -->

举个例子，下面的示例配置了编辑器内代码注释的颜色。
<!-- For example, the following would change the color of comments within the editor: -->

```json
{
  "editor.tokenColorCustomizations": {
    "comments": "#FF0000"
  }
}
```


在语法颜色的设置中，支持一组简单的标记类型，如 `comments`、`string` 和 `numbers`。如果你想要更多的颜色，你需要直接使用TextMate 主题规则，这在[语法高亮指南](/docs/documents/vscode-extension-doc/language-extensions/syntax-highlight-guide)中有详细解释。



<!-- The setting supports a simple model with a set of common token types such as 'comments', 'strings' and 'numbers' available. If you want to color more than that, you need to use TextMate theme rules directly, which are explained in detail in the [Syntax Highlighting guide](/api/language-extensions/syntax-highlight-guide). -->

## 语义化的颜色
<!-- ## Semantic colors -->

语义化的代码高亮在 VS Code 1.43 版本中对 TypeScript 和 JavaScript 开始提供支持。我们期望这项特性在未来会很快适配其它语言。

<!-- Semantic highlighting is available for TypeScript and JavaScript in VS Code release 1.43. We expect it to be adopted by other languages soon. -->

语义高亮丰富了基于语言服务中符号信息的语法着色，并且对项目有了更全面的了解。当语言服务开始运行，计算出了语义令牌后，编辑器的颜色就会发生变化。

<!-- Semantic highlighting enriches syntax coloring based on symbol information from the language service, which has more complete understanding of the project. The coloring changes appear once the language server is running and has computed the semantic tokens. -->

每个主题使用主题定义的一部分来决定是否启用语义高亮，每个样式均由主题的规则来确定。
<!-- Each theme controls whether to enable semantic highlighting with a specific setting that is part of the theme definition. The style of each semantic token is defined by the theme's styling rules. -->

用户可以使用 `editor.tokenColorCustomizations` 设置项来覆盖语义化高亮和颜色规则的设置。
<!-- Users can override the semantic highlighting feature and colorization rules using the `editor.tokenColorCustomizations` setting: -->

下面的示例为一个指定的主题启用了语义高亮、
<!-- Enable semantic highlighting for a specific theme: -->

```json
"editor.tokenColorCustomizations": {
    "[Material Theme]": {
        "semanticHighlighting": true
    }
},
```

主题可以为语义令牌规定主题规则，就像 [语法高亮指南](/documents/vscode-extension-doc/language-extensions/syntax-highlight-guide#semantic-theming) 中规定的那样。
<!-- Themes can define theming rules for semantic tokens as described in the [Syntax Highlighting guide](/api/language-extensions/syntax-highlight-guide#semantic-theming). -->

## 创建颜色主题
<!-- ## Create a new Color Theme -->

使用 `workbench.colorCustomizations` 和 `editor.tokenColorCustomizations`，即刻创建一个主题。
<!-- Once you have tweaked your theme colors using `workbench.colorCustomizations` and `editor.tokenColorCustomizations`, it's time to create the actual theme. -->

1. 使用命令面板中的 **Developer: Generate Color Theme from Current Settings** 命令生成一个主题文件。
<!-- 1. Generate a theme file using the **Developer: Generate Color Theme from Current Settings** command from the **Command Palette** -->

2. 使用 VS Code 的 [Yeoman](https://yeoman.io) 插件生成工具，生成一个主题插件：
<!-- 2. Use VS Code's [Yeoman](https://yeoman.io) extension generator to generate a new theme extension: -->

   ```bash
   npm install -g yo generator-code
   yo code
   ```
3. 如果你像前文所描述的那样自定义过主题，在这里选择 `Start fresh`.
<!-- 3. If you customized a theme as described above, select 'Start fresh'. -->

   ![yo code theme](./images/color-theme/yocode-colortheme.png)

4. 从设置中复制生成好的主题文件到一个新的插件中。
<!-- 4. Copy the theme file generated from your settings to the new extension. -->

你同样可以告诉插件生成工具，从一个 TextMate 主题文件（.thTheme）中一个导入一个已有的 TextMate 主题，并将其打包为 VS Code 中可用的格式。或者你有一个下载好的主题，将主题中的 `tokenColors` 字段替换为 `.thTheme` 文件的路径。
<!-- You can also use an existing TextMate theme by telling the extension generator to import a TextMate theme file (.tmTheme) and package it for use in VS Code. Alternatively, if you have already downloaded the theme, replace the `tokenColors` section with a link to the `.tmTheme` file to use. -->

```json
{
  "type": "dark",
  "colors": {
    "editor.background": "#1e1e1e",
    "editor.foreground": "#d4d4d4",
    "editorIndentGuide.background": "#404040",
    "editorRuler.foreground": "#333333",
    "activityBarBadge.background": "#007acc",
    "sideBarTitle.foreground": "#bbbbbb"
  },
  "tokenColors": "./Diner.tmTheme"
}
```

> **提示：** 将你的定义颜色的文件的文件名设置为 `-color-theme.json` 后缀，你可以在编辑时获得鼠标悬停提示、代码补全、颜色预览、颜色选取器。
<!-- > **Tip:** Give your color definition file the `-color-theme.json` suffix and you will get hovers, code completion, color decorators, and color pickers when editing. -->

> **提示：** [ColorSublime](https://colorsublime.github.io) 中有数以百计的 TextMate 主题可供选择。选择一个你喜欢的主题，复制它的链接，可以用在 Yeoman 生成器中，或是用在你自己的插件中。这些主题的文件名类似 `"https://raw.githubusercontent.com/Colorsublime/Colorsublime-Themes/master/themes/(name).tmTheme"`。
<!-- > **Tip:** [ColorSublime](https://colorsublime.github.io) has hundreds of existing TextMate themes to choose from. Pick a theme you like and copy the Download link to use in the Yeoman generator or into your extension. It will be in a format like `"https://raw.githubusercontent.com/Colorsublime/Colorsublime-Themes/master/themes/(name).tmTheme"` -->

## 测试颜色主题
<!-- ## Test a new Color Theme -->

要测试一个新的主题，可以按下 F5 来启动一个插件开发宿主窗口。
<!-- To try out the new theme, press F5 to launch an Extension Development Host window. -->

打开颜色主题选取器 **文件** > **首选项** > **主题** > **颜色主题**，此时你会看到你的主题在下拉列表中。使用上下方向键可以查看你的主题的预览。
<!-- There, open the Color Theme picker with **File** > **Preferences** > **Theme** > **Color Theme** and you can see your theme in the dropdown list. Arrow up and down to see a live preview of your theme. -->

![select my theme](images/color-theme/mytheme.png)

对主题文件的改动将会在 `插件开发宿主窗口` 实时看到效果。
<!-- Changes to the theme file are applied live in the `Extension Development Host` window. -->

## 向插件市场发布主题
<!-- ## Publishing a Theme to the Extension Marketplace -->

如果你愿意向社区分享你的主题，你可以将它发布到 [插件市场](https://code.visualstudio.com/docs/editor/extension-marketplace)。你可以使用 [vsce 发布工具](/documents/vscode-extension-doc/working-with-extensions/publishing-extension) 打包并发布你的插件。
<!-- If you'd like to share your new theme with the community, you can publish it to the [Extension Marketplace](/docs/editor/extension-marketplace). Use the [vsce publishing tool](/api/working-with-extensions/publishing-extension) to package your theme and publish it to the VS Code Marketplace. -->

> **提示：** 如果想让其他用户可以很方便地找到你的主题，你可以在主题描述中包含类似 "theme"、“主题” 等关键词，并且在 `package.json` 的 `Category` 字段中填写 `Themes`。
<!-- > **Tip:** To make it easy for users to find your theme, include the word "theme" in the extension description and set the `Category` to `Themes` in your `package.json`. -->

我们同样有一些建议，可以让你的插件在 VS Code 插件市场中看起来更好看，你可以查看 [插件市场提交小贴士](/documents/vscode-extension-doc/references/extension-manifest#marketplace-presentation-tips)。
<!-- We also have recommendations on how to make your extension look great on the VS Code Marketplace, see [Marketplace Presentation Tips](/api/references/extension-manifest#marketplace-presentation-tips). -->


## 添加一个新的颜色 ID
<!-- ## Adding a new Color ID -->

颜色 ID 可以通过 [颜色 Contribute 配置项](/documents/vscode-extension-doc/references/contribution-points#contributes.colors) 来提供。这些颜色同样会在在 `workbench.colorCustomizations` 设置项中使用代码补全时，和颜色主题定义文件中出现。用户可以在 [插件详情页](https://code.visualstudio.com/docs/editor/extension-marketplace#_extension-details) 中查看插件都定义了哪些颜色。

<!-- Color IDs can also be contributed by extensions through the [color contribution point](/api/references/contribution-points#contributes.colors). These colors also appear when using code complete in the `workbench.colorCustomizations` settings and the color theme definition file. Users can see what colors an extension defines in the [extension contributions](/docs/editor/extension-marketplace#_extension-details) tab. -->

## 延伸阅读
<!-- ## Further reading -->

- [CSS Tricks - 创建一个 VS Code 主题](https://css-tricks.com/creating-a-vs-code-theme/)
