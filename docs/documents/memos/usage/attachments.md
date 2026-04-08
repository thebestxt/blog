---
title: 附件
description: 为笔记添加文件。选择正确的存储方式。
---

<!-- # Attachments -->
# 附件

<!-- > Add files to memos and choose the right storage model for them. -->
> 为笔记添加文件。选择正确的存储方式。

<!-- Attachments let you keep files close to the notes they belong to. This is useful for screenshots, design references, PDFs, exported data, and other supporting material. -->

附件功能可以让文件和所属的笔记紧密关联起来。这对于屏幕截图、设计引用、PDF 文件、导出的数据以及其它的支持材料十分有用。

<!-- ## Typical attachment flow -->
## 附件的一般使用方式

<!-- - drag a file into the editor -->
- 将文件拖入编辑器
<!-- - use the upload control in the toolbar -->
- 使用工具栏的上传按钮
<!-- - paste screenshots directly from the clipboard when supported -->
- 直接粘贴截图（如果支持）。

<!-- ## Common attachment types -->
## 常见的附件形式

<!-- - images and screenshots -->
- 图片和截图
<!-- - PDFs and documents -->
- PDF 和文档
<!-- - audio or video files when your storage policy allows them -->
- 音频和视频文件（当你的存储策略允许时）
<!-- - exported artifacts such as logs or data files -->
- 导出的制品文件（例如日志或数据文件）

<!-- ## Storage implications -->
## 附件的存储方式

<!-- Attachments depend on the storage backend chosen for the instance: -->
附件功能依赖于当前实例所选的存储后端：

<!-- - database storage keeps everything together -->
- 使用数据库存储，会让所有东西都存在一起。
<!-- - local filesystem storage keeps files on the host or volume -->
- 使用本地文件系统存储，会将文件存在主机或数据卷上。
<!-- - S3-compatible storage separates files from the app host -->
- 使用 S3 兼容存储，可以将存储和应用分离。

<!-- ## Operational guidance -->
## 实用指南

<!-- - match your backup plan to your attachment storage backend -->
- 为你的存储后端规划合适的备份方案。
<!-- - use sensible upload limits -->
- 使用合理的上传限制。
<!-- - review public memo visibility carefully when attachments are involved -->
- 如果笔记添加了附件，记得检查笔记的可见性。
<!-- - remember that media-heavy instances need stronger storage planning than text-only instances -->
- 重媒体的实例相比于只写文本的实例，更需要一个健壮的存储方案。
