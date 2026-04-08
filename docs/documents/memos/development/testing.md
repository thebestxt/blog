---
title: 测试
description: 在开 PR 或是部署一个自定义构建版本之前，先进行测试
---

# 测试

<!-- > Run the most useful checks before opening a PR or deploying a custom build. -->
> 在开 PR 或是部署一个自定义构建版本之前，先进行测试

<!-- Testing should stay close to the kind of change you made. -->
测试应贴近你所做的更改。


<!-- ## Common checks -->
## 通常的检查事项

<!-- - backend tests for server or store changes -->
- 服务或存储变更：进行后端测试
<!-- - frontend build and targeted UI checks for web changes -->
- 页面变更：构建前端、检查界面
<!-- - formatting and linting where required by the repo -->
- 在代码库需要的位置进行格式和代码审查
<!-- - a local smoke test with the built app when behavior changed -->
- 当相关行为有所变更，对构建的应用进行本地的冒烟测试

<!-- ## Typical commands -->
## 常用命令

```bash
go test ./...
go test ./store/...
go test -cover ./...
go test -race ./...
```

<!-- If frontend changes are involved, also run the relevant web checks used by the repo. -->
如果涉及前端变更，还需要运行仓库中相关的 web 检查。

<!-- ## Practical habit -->
## 实用习惯

<!-- Run the smallest useful test loop while developing, then run a broader validation pass before asking for review. -->

在开发过程中，先进行最小的可用性测试，然后在请求审核之前运行更广泛的测试。