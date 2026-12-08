---
title: '软件图标主题'
slug: 'vscode-extension-doc/extension-guides/product-icon-theme'
---

<!-- # Product Icon Theme -->

VS Code 包含一组内置的图标，在视图、编辑器、悬停菜单，状态栏、插件等位置随处可见。例如你可以在搜索栏按钮、视图内的图标、状态栏中、断点、编辑器中、文件夹图标等位置看到它们。
<!-- Visual Studio Code contains a set of built-in icons that are used in views and the editor, but can also be referenced in hovers, the status bar, and even by extensions. Examples are the icons in filter action buttons and view icons, in the status bar, breakpoints, and the folding icons in trees and the editor. -->

软件图标主题允许插件重新定义这些图标，来给 VS Code 一个不一样的外观。其中文件图标和插件提供的图标没有包含在软件图标主题中。（文件图标是包含在文件图标主题中）
<!-- A product icon theme allows an extension to redefine these icons to give VS Code a custom appearance. Not covered by product icon themes are the file icons (covered by file icon themes) and icons contributed by extensions. -->

VS Code 要求软件图标主题中的图标使用字体图标（iconfont），并且现阶段限制为单色。图标的颜色取决于图标所展示的位置，并且颜色由当前的颜色主题定义。
<!-- VS Code requires the icons to be defined as glyph in an icon font and (currently) limits product icons to consist of a single color. The color used for an icon is specific to the place where it is shown and is defined by the active color theme. -->

## 添加新的软件图标主题
<!-- ## Adding a new product icon theme -->
创建一个 VS Code 插件，在 `package.json` 的 Contribute 配置项中添加 `productIconThemes`。
<!-- To define your own product icon theme, start by creating a VS Code extension and add the `productIconThemes` contribution point to the extension's `package.json`. -->

```json
{
  "contributes": {
    "productIconThemes": [
      {
        "id": "aliensAreBack",
        "label": "Aliens Are Back",
        "path": "./producticons/aliens-product-icon-theme.json"
      }
    ]
  }
}
```

`id` 是软件图标主题的标识符，会在设置中用到，所以要保证它的唯一性和可读性。`label` 是主题选择器中显示的内容。`path` 指向插件中一个定义了图标组的文件。如果你的文件名遵循 `*product-icon-theme.json` 模式，你可以在 VS Code 中编辑它的时候得到自动补全和悬停提示的支持。

<!-- The `id` is the identifier for the product icon theme. It is used in the settings, so make it unique but also readable. `label` is shown in the product icon theme picker dropdown. The `path` points to a file in the extension that defines the icon set. If your file name follows the `*product-icon-theme.json` name scheme, you will get completion support and hovers when editing the product icon theme file in VS Code. -->

## 软件图标定义文件
<!-- ## Product icon definition file -->

软件图标定义文件是一个 JSON 文件，它定义了一个或多个图标字体，以及一组图标的定义。
<!-- The product icon definition file is a JSON file defining one or more icon fonts and a set of icon definitions. -->

### 字体定义
<!-- ### Font definitions -->

你可以在 `font` 定义至少一个的你要使用的字体图标。
<!-- The `fonts` section lets you declare any number of glyph fonts that you want to use, but must define at least one font definition. -->

这些图标可以稍后在图标定义中使用。当一个图标定义没有指定一个字体 ID 时，第一个定义的字体将会作为默认值被使用。
<!-- These fonts can later be referenced in the icon definitions. The font declared first will be used as the default if an icon definition does not specify a font ID. -->

将字体文件复制到你的插件中，并且相应地，设置好对应的路径。
<!-- Copy the font file into your extension and set the path accordingly. -->

推荐你使用 [WOFF](https://developer.mozilla.org/docs/Web/Guide/WOFF) 字体。
<!-- It is recommended that you use [WOFF](https://developer.mozilla.org/docs/Web/Guide/WOFF) fonts. -->

- 将 `format` 设置为 `woff`
<!-- - Set 'woff' as the format. -->
- `weight` 属性值的定义在 [这里](https://developer.mozilla.org/docs/Web/CSS/font-weight#Values)。
<!-- - The weight property values are defined [here](https://developer.mozilla.org/docs/Web/CSS/font-weight#Values). -->
- `style` 属性值的定义在 [这里](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-style#Values)。
<!-- - The style property values are defined [here](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-style#Values). -->

```json
{
  "fonts": [
    {
      "id": "alien-font",
      "src": [
        {
          "path": "./alien.woff",
          "format": "woff"
        }
      ],
      "weight": "normal",
      "style": "normal"
    }
  ]
}
```

### 图标定义
<!-- ### Icon definitions -->

VS Code 定义了一系列的图标 ID，视图通过这个列表来引用图标。软件图标的 `iconDefinitions` 配置项为这些 ID 分配新的图标。
<!-- VS Code defines a list of icon IDs through which the icons are referenced by the views. The product icon's `iconDefinitions` section assigns new icons to these IDs. -->

每个图标定义都使用 `fontId` 引用 `fonts` 部分中定义的字体之一。如果没有指定 `fontId`，则采用字体定义中列出的第一种字体。

<!-- Each definition uses `fontId` to reference one of the fonts defined in the `fonts` section. If `fontId` is omitted, the first font listed in  the font definitions is taken. -->

```json
{
  "iconDefinitions": {
    "dialog-close": {
      "fontCharacter": "\\43",
      "fontId": "alien-font"
    },
  }
}
```

所有的图标标识符可以在 [图标参考](/documents/vscode-extension-doc/references/icons-in-labels/#icon-listing) 找到。
<!-- A list of all icon identifiers can be found in the [icon reference](/api/references/icons-in-labels#icon-listing). -->

## 开发与测试
<!-- ## Develop and test -->

VS Code 内置了对 `package.json` 文件以及软件图标主题文件的编辑支持。想要获得编辑支持，你需要让你的主题文件名以 `product-icon-theme.json` 结尾。这允许 VS Code 为包括已知的 ID 的全部的属性进行代码补全、悬停显示、属性验证。

<!-- VS Code has built-in editing support for the `package.json` file as well as for product icon theme files. To get that, your theme file name needs to end with `product-icon-theme.json`. This enables code completion on all properties including the known icon IDs as well as hovers and validation. -->

要对一个软件图标主题进行测试，首先在 VS Code 中打开插件目录，然后按 `kb(workbench.action.debug.start)`。这会在一个插件开发宿主窗口中运行插件。在新打开的这个窗口中，你的插件会自动启用，并且插件会自动切换到第一个软件图标主题。
<!-- To try out a product icon theme, open the extension folder in VS Code and press `kb(workbench.action.debug.start)`. This will run the extension in an extension development host window. The window has your extension enabled and the extension will automatically switch to the first product icon theme. -->

启动调试后，主题下的所有文件都会被 VS Code 监听，并且有任何改动时都会在调试窗口上实时看到变化，你会在任何文件被修改时看到相应的变化。

<!-- Also, the theme file is watched for changes and updates to the icons will be applied automatically whenever the theme file is modified. As you work on the product icon definition file, you will see the changes live on save. -->

你可以使用命令 **Preferences: Product Icon Theme** 在软件图标主题之间切换。
<!-- To switch between product icon themes, use the command **Preferences: Product Icon Theme**. -->

要找出 VS Code 界面上某个正在使用的图标的具体路径，使用 **帮助 > 切换开发人员工具** 打开开发工具，然后：
<!-- To find out which icon is used at a certain location in the VS Code UI, open Developer Tools by running **Help > Toggle Developer Tools** and then: -->

- 点击开发工具左上角的「检查」工具（鼠标箭头）。
<!-- - Click on the Developer Tools inspect tool in the upper left. -->
- 把鼠标移动到你想要找的图标上。
<!-- - Move the mouse over the icon to inspect. -->
- 如果图标的 class 是 `codicon.codicon-remote`，那么图标 ID 是 `remote`。
<!-- - If the icon's class name is `codicon.codicon-remote`, then the icon ID is `remote`. -->

![开发工具 - 检查](/uploads/documents/vscode-extension-doc/extension-guides/product-icon-theme/dev-tool-select-tool.png)

## 示例
<!-- ## Sample -->

[软件颜色主题示例](https://github.com/microsoft/vscode-extension-samples/tree/main/product-icon-theme-sample)，可以用这个做练习。
<!-- The [Product Color Theme sample](https://github.com/microsoft/vscode-extension-samples/tree/main/product-icon-theme-sample) can be used as a playground. -->
