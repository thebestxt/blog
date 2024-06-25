<script setup>
import { VPTeamMembers } from 'vitepress/theme'
import members from './teamMembers.ts'

</script>
# 关于：VS Code 扩展开发文档

## 原文档地址

[Visual Studio Code: Extension API](https://code.visualstudio.com/api/extension-guides/overview)

## 协作指南

1. Clone 项目
2. 修改文件进行翻译
3. 提交 Pull Request

## 翻译指南

文档以`篇`为单位进行翻译，翻译之前先选定一篇你想要翻译的文档。

先修改 `toc.json`，找到你想翻译的一篇文档。

```json
{
    "name": "Get Started",
    "area": "get-started",
    "topics": [
        ["Your First Extension", "/api/get-started/your-first-extension"],
        ["Extension Anatomy", "/api/get-started/extension-anatomy"],
        ["Wrapping Up", "/api/get-started/wrapping-up"]
    ]
}
```
其中，`name`、`topic[0]`是标题，可以进行翻译。`area`、`topics[1]` 是链接地址，不要进行改动。

然后根据 `topics[1]` 找到对应的 markdown 文档，进行翻译。

## 参与贡献者

> 加入协作后，请自行修改 `teamMembers.ts`，补充你的信息。

<VPTeamMembers size="small" :members="members" />
