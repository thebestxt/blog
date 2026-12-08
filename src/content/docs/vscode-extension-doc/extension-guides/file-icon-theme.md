---
title: '文件图标主题'
slug: 'vscode-extension-doc/extension-guides/file-icon-theme'
---

VS Code 的文件浏览器中，在文件名旁边显示了一些图标。一个插件可以提供整套的图标，用户可以从多个插件提供的图标以及内置的图标中选择。
<!-- Visual Studio Code displays icons next to filenames throughout its UI, and extensions can contribute new sets of file icons that users can choose from. -->

## 添加新的文件图标主题
<!-- ## Adding a new File Icon Theme -->

你可以使用图标（最好是 SVG）和字体图标来创建文件图标主题。举个例子，你可以查看这两个内置的文件图标主题：[Minimal](https://github.com/microsoft/vscode/tree/main/extensions/theme-defaults)、[Seti](https://github.com/microsoft/vscode/tree/main/extensions/theme-seti)。
<!-- You can create your own file icon theme from icons (preferably SVG) and from icon fonts. As example, check out the two built-in themes: [Minimal](https://github.com/microsoft/vscode/tree/main/extensions/theme-defaults) and [Seti](https://github.com/microsoft/vscode/tree/main/extensions/theme-seti). -->

开始之前，创建一个 VS Code 插件，添加 `iconTheme` Contribute 配置项。
<!-- To begin, create a VS Code extension and add the `iconTheme` contribution point. -->

```json
{
  "contributes": {
    "iconThemes": [
      {
        "id": "turtles",
        "label": "Turtles",
        "path": "./fileicons/turtles-icon-theme.json"
      }
    ]
  }
}
```

`id` 是图标主题的标识符，用于在设置中区分每个主题，所以在设置的时候尽量保持它的唯一性和可读性。`label` 用于在主题选择器的下拉列表中。`path` 配置项是插件项目中一图标合集的文件路径，这个文件中记录了一个图标合集的位置。如果图标集的文件名都遵循 `*icon-theme.json` 的格式，你就可以在 VS Code 中输入文件名时得到输入提示和悬停信息。
<!-- The `id` is the identifier for the icon theme. It is used as an identifier in the settings, so make it unique but also readable. `label` is shown in the file icon theme picker dropdown. The `path` points to a file in the extension that defines the icon set. If your icon set name follows the `*icon-theme.json` name scheme, you will get completion support and hovers in VS Code. -->

### 图标集文件
<!-- ### File Icon Set File -->

图标集文件是一个 JSON 文件，定义了文件图标之间的关联。
<!-- The file icon set file is a JSON file consisting of file icon associations and icon definitions. -->

图标关联对象将文件类型（('file', 'folder', 'json-file'...)）和图标定义关联在一起，图标定义记录了图标文件的位置，它可以是一个图片文件，也可以是一个字体中的形状。
<!-- An icon association maps a file type ('file', 'folder', 'json-file'...) to an icon definition. Icon definitions define where the icon is located: That can be an image file or also glyph in a font. -->

### 图标定义
<!-- ### Icon definitions -->

`iconDefinitions` 字段包含所有的图标定义。每个定义都包含一个 id，此 id 用于在其它位置引用该定义，这样形成了一对多的关系，也就是一个图标定义可以被多个文件关联引用。
<!-- The `iconDefinitions` section contains all definitions. Each definition has an id, which will be used to reference the definition. A definition can be referenced also by more than one file association. -->

```json
{
  "iconDefinitions": {
    "_folder_dark": {
      "iconPath": "./images/Folder_16x_inverse.svg"
    }
  }
}
```

上面的是一个标识符为 `_folder_mark` 的图标定义。
<!-- This icon definition above contains a definition with the identifier `_folder_dark`. -->

下面是图标定义中支持的属性：
<!-- The following properties are supported: -->

- `iconPath`：当使用 svg 或 png 的时候，`iconPath` 是图片路径。
<!-- - `iconPath`: When using a svg/png: the path to the image. -->
- `fontCharacter`：当使用符号字体的时候，`fontCharacter` 是字体文件中的字符。
<!-- - `fontCharacter`: When using a glyph font: The character in the font to use. -->
- `fontColor`：当使用符号字体的时候，`fontColor` 是用在符号字体上的颜色。
<!-- - `fontColor`: When using a glyph font: The color to use for the glyph. -->
- `fontSize`：当使用一个字体的时候，`fontSize` 是字体大小。默认情况下将使用字体规格中规定的大小，通常是相对于父元素字体的大小，例如 150%。
<!-- - `fontSize`: When using a font: The font size. By default, the size specified in the font specification is used. Should be a relative size (e.g. 150%) to the parent font size. -->
- `fontId`：当使用一个字体的时候，`fontId` 是字体的 id。如果没有指定 id，将默认选定字体规格定义中指定的第一个字体。
<!-- - `fontId`: When using a font: The id of the font. If not specified, the first font specified in font specification section will be picked. -->

### 文件关联
<!-- ### File association -->

图标可以关联到文件夹、文件夹名称、文件、文件类型、文件名和 [语言 ID](/documents/vscode-extension-doc/references/contribution-points/#contributes.languages)。
<!-- Icons can be associated to folders, folder names, files, file extensions, file names and [language IDs](/api/references/contribution-points#contributes.languages). -->

此外，上述的每一个关联中，都可以针对 `light` 浅色和 `highContrast` 高对比度进行细化配置。
<!-- Additionally each of these associations can be refined for 'light' and 'highContrast' color themes. -->

每一个文件关联都指向一个图标定义。
<!-- Each file association points to an icon definition. -->

```json
{
  "file": "_file_dark",
  "folder": "_folder_dark",
  "folderExpanded": "_folder_open_dark",
  "folderNames": {
    ".vscode": "_vscode_folder"
  },
  "fileExtensions": {
    "ini": "_ini_file"
  },
  "fileNames": {
    "win.ini": "_win_ini_file"
  },
  "languageIds": {
    "ini": "_ini_file"
  },
  "light": {
    "folderExpanded": "_folder_open_light",
    "folder": "_folder_light",
    "file": "_file_light",
    "fileExtensions": {
      "ini": "_ini_file_light"
    }
  },
  "highContrast": {}
}
```

- `file` 是默认的文件图标，会在没有匹配到主题的文件、文件名、语言 ID 时作为默认图标显示。现在，所有在图标定义中定义的属性都将被继承（仅与符号字体相关，这对 fontSize 很有用）。
<!-- - `file` is the default file icon, shown for all files that don't match any extension, filename or language ID. Currently all properties defined by the definition of the file icon will be inherited (only relevant for font glyphs, useful for the fontSize). -->

- `folder` 是文件夹折叠状态下的图标，如果 `folderExpanded` 没有设置，`folder` 也会在文件夹打开状态下显示。也可以使用`folderNames` 来使用文件夹名称来匹配图标。
<!-- - `folder` is the folder icon for collapsed folders, and if `folderExpanded` is not set, also for expanded folders. Icons for specific folder names can be associated using the `folderNames` property. -->
  文件夹图标是可选的，如果没有设置，将不会为文件夹显示图标。
  <!-- The folder icon is optional. If not set, no icon will be shown for folder. -->

- `folderExpanded` 是文件夹展开时的图标。展开文件夹的图标是可选的，如果没有设置，则会显示 `folder` 中定义的图标。
<!-- - `folderExpanded` is the folder icon for expanded folders. The expanded folder icon is optional. If not set, the icon defined for `folder` will be shown. -->
- `folderNames` 使用文件夹名称关联图标。对象的 key 是文件夹名称，可以使用 * 作为前缀，表示任何父路径下的此名称的文件夹。不支持正则表达式和通配符。文件夹名称在匹配的时候不区分大小写。
<!-- - `folderNames` associates folder names to icons. The key of the set is the folder name, optionally prefixed by a single parent path segment (*). Patterns or wildcards are not supported. Folder name matching is case insensitive. -->
- `folderNamesExpanded` 和 `folderNames` 作用相同，只是特别地用来关联打开的文件夹。
<!-- - `folderNamesExpanded` associates folder names to icons for expanded folder. The key of the set is the folder name, optionally prefixed by a single parent path segment (*). Patterns or wildcards are not supported. Folder name matching is case insensitive. -->
- `rootFolder` 是工作区根节点的文件夹图标，如果 `rootFolderExpanded` 没有设置，`rootFolder` 同样作为打开的根节点图标。如果没有设置 `rootFolder`，将会使用 `folder` 中定义的图标作为工作区根节点图标。
<!-- - `rootFolder` is the folder icon for collapsed workspace root folders , and if `rootFolderExpanded` is not set, also for expanded workspace root folders. If not set, the icon defined for `folder` will be shown for workspace root folders. -->
- `rootFolderExpanded` 是工作区根节点的打开状态下的图标。如果没有设置，将会使用 `rootFolder` 中配置的图标。
<!-- - `rootFolderExpanded` is the folder icon for expanded workspace root folders. If not set, the icon defined for `rootFolder` will be shown for expanded workspace root folders. -->
- `rootFolderNames` 使用名称来关联工作区根节点图标，和 `folderNames` `folderNamesExpanded` 的作用方式相同，只不过 `rootFolderNames` 关联的是工作区根节点图标。
<!-- - `rootFolderNames` associates root folder names to icons. The key of the set is the folder name. Patterns or wildcards are not supported. Root folder name matching is case insensitive. -->
- `rootFolderNamesExpanded` 与 `rootFolderNames` 作用相同，只是针对根节点展开状态下的图标。
<!-- - `rootFolderNamesExpanded` associates root folder names to icons for expanded folder. The key of the set is the folder name. Patterns or wildcards are not supported. Root folder name matching is case insensitive. -->
- `languageIds` 使用语言来关联图标。对象中的 key 是 [language Contribute 配置项](/documents/vscode-extension-doc/references/contribution-points/#contributes.languages) 中配置的语言 ID。一个文件的语言是基于其扩展名和 language Contribute 配置项中中配置的文件名来评估的。
<!-- - `languageIds` associates languages to icons. The key in the set is the language ID as defined in the [language contribution point](/api/references/contribution-points#contributes.languages). The language of a file is evaluated based on the file extensions and file names as defined in the language contribution. Note that the 'first line match' of the language contribution is not considered. -->
- `fileExtensions` 使用文件扩展名来关联图标。对象中的 key 是文件扩展名。扩展名部分是文件名中，点（.）后面的部分，不包括点。文件名中如果有多个点，比如 `lib.d.ts`，这将会匹配到多个扩展名：`d.ts` 和 `ts`。文件扩展名字段中可以使用 * 作为前缀，来表示任何路径中任何文件名的此扩展名的文件。扩展名在匹配的时候同样不区分大小写。

<!-- - `fileExtensions` associates file extensions to icons. The key in the set is the file extension name. The extension name is a file name segment after a dot (not including the dot). File names with multiple dots such as `lib.d.ts` can match multiple extensions; 'd.ts' and 'ts'. Optionally, the file extension name can be prefixed by a single parent path segment (*). Extensions are compared case insensitive. -->
- `fileNames` 使用文件名来关联图标。对象中的 key 是完整的文件名，不包含任何路径。可以使用 * 作为前缀，来表示任何路径下的此名称的文件。不支持正则表达式和通配符。文件名匹配的时候不区分大小写。文件名匹配的优先级最高，使用文件名匹配到的图标，会优先于扩展名匹配和语言 ID 匹配。
<!-- - `fileNames` associates file names to icons. The key in the set is the full file name, not including any path segments. Optionally, the file extension name can be prefixed by a single parent path segment (*). Patterns or wildcards are not supported. File name matching is case insensitive. A 'fileName' match is the strongest match, and the icon associated to the file name will be preferred over an icon of a matching fileExtension and also of a matching language ID. -->

(*) 一些匹配方式 （`folderNames`, `folderNamesExpanded`, `fileExtensions`, `fileNames`）可以使用 * 作为前缀。使用这种匹配方式时，只有当对应文件/文件夹/扩展名的直接路径名匹配时，才会匹配成功。这可以给一些特定文件夹赋予特别的外观（如 `system`）：

<!-- (*) Some property keys (`folderNames`, `folderNamesExpanded`, `fileExtensions`, `fileNames`) can be prefixed by a single parent path segment. The icon will only be used if the resource's direct parent folder matches the parent path folder. This can be used to give resources in a particular folder (for example, `system`) a different appearance: -->

```json
  "fileNames": {
    "system/win.ini": "_win_ini_file"
  },
```

`system/win.ini` 意味着所有名为 `system` 的文件夹下，所有文件名为 `win.ini` 的文件都会匹配成功，
<!-- `system/win.ini` means that the association matches files called `win.ini` directly in a folder `system` -->

```json
  "fileExtensions": {
    "system/ini": "_ini_file"
  },
```

`system/ini` 意味着所有名为 `system` 的文件夹下，所有文件名是 `*.ini` 的文件都会匹配成功。
<!-- `system/ini` means that the association matches files called `*.ini` directly in a folder `system` -->

文件名匹配、扩展名匹配，以及它们各自是否带有父路径，这几种匹配方式的优先级是：

<!-- A file extension match is preferred over a language match, but is weaker than a file name match. A match with a parent path segment is preferred over a match without such a segment of the same kind. -->

`带有父路径的文件名匹配 > 文件名匹配 > 带有父路径的扩展名匹配 > 文件扩展名匹配 > 语言匹配 ...`
<!-- `file name match with parent > file name match > file extension match with parent > file extension match > language match ...` -->

`light 明亮` 和 `highContrast 高对比度` 部分和上述内容相同，都各自具有上述的关联属性。它们都可以覆盖相应的主题图标。
<!-- The `light` and the `highContrast` section have the same file association properties as just listed. They allow to override icons for the corresponding themes. -->

### 字体定义
<!-- ### Font definitions -->

`font` 中你可以定义你想要使用的符号字体。
<!-- The `fonts` section lets you declare any number of glyph fonts that you want to use. -->

在后续的开发中，你可以在图标定义中引用这些字体。如果图标定义未指定字体 id，则最先声明的字体将作为默认字体。
<!-- You can later reference these fonts in the icon definitions. The font declared first will be used as the default if an icon definition does not specify a font id. -->

复制字体文件到你的插件中，再设置好对应的路径。
<!-- Copy the font file into your extension and set the path accordingly. -->

更推荐使用 [WOFF](https://developer.mozilla.org/docs/Web/Guide/WOFF) 格式的字体。
<!-- It is recommended to use [WOFF](https://developer.mozilla.org/docs/Web/Guide/WOFF) fonts. -->

- 设置 `woff` 格式。
<!-- - Set 'woff' as the format. -->
- weight 属性值[定义](https://developer.mozilla.org/docs/Web/CSS/font-weight#Values)。
<!-- - the weight property values are defined [here](https://developer.mozilla.org/docs/Web/CSS/font-weight#Values). -->
- style 属性值[定义](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-style#Values)。
<!-- - the style property values are defined [here](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-style#Values). -->
- 当使用字体图标时，size 应该是相当于与字体大小的值，通常是一个百分数。
<!-- - the size should be relative to the font size where the icon is used. Therefore, always use percentage. -->

```json
{
  "fonts": [
    {
      "id": "turtles-font",
      "src": [
        {
          "path": "./turtles.woff",
          "format": "woff"
        }
      ],
      "weight": "normal",
      "style": "normal",
      "size": "150%"
    }
  ],
  "iconDefinitions": {
    "_file": {
      "fontCharacter": "\\E002",
      "fontColor": "#5f8b3b",
      "fontId": "turtles-font"
    }
  }
}
```

### 文件图标主题中的文件夹图标
<!-- ### Folder icons in File Icon Themes -->

文件图标主题会告诉文件浏览器，当文件图标足以表达文件夹的折叠状态时，就不需要显示默认的文件夹图标了。这个模式可以使用文件图标主题定义文件中，`"hidesExplorerArrows":true` 配置项来进行配置。
<!-- File Icon themes can instruct the File Explorer not to show the default folder icon (the rotating triangles or "twisties") when the folder icons are good enough to indicate the expansion state of a folder. This mode is enabled by setting `"hidesExplorerArrows":true` in the File Icon theme definition file. -->

### 语言默认图标
<!-- ### Language default icons -->

语言 Contribute 配置项可以为语言配置图标。
<!-- Language contributors can define an icon for the language. -->

```jsonc
{
  "contributes": {
    "languages": [
      {
        "id": "latex",
        // ...
        "icon": {
          "light": "./icons/latex-light.png",
          "dark": "./icons/latex-dark.png"
        }
      }
  ]
```

如果一个文件图标主题仅有该语言对应的通用文件图标，那么则使用该图标。
<!-- The icon is used if a file icon theme only has a generic file icon for the language. -->

只有在如下情况下才会显示语言默认图标：
<!-- Language default icons are only shown if: -->
- 文件图标主题具有特定的文件图标。例如 `Minimal` 没有指定的文件图标，因此不使用语言的默认图标。
<!-- - the file icon theme has specific file icons. E.g. `Minimal` does not have specific file icons and therefore does not use the language default icons -->
- 文件图标主题对指定的语言、扩展名、文件名没有图标。
<!-- - the file icon theme does not contain an icon for the given language, file extension or file name. -->
- 文件图标主题没有定义 `"showLanguageModeIcons":false`
<!-- - the file icon theme does not define `"showLanguageModeIcons":false` -->

语言默认图标通常会在如下情况下显示：
<!-- Language default icons are always shown if -->
- 文件图标主题定义了 `"showLanguageModeIcons":true`
<!-- - the file icon theme does define `"showLanguageModeIcons":true` -->
