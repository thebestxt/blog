# 攻略流程图示例

这是游戏攻略流程图页的占位分区。确定游戏名之后，把目录 `docs/game/guide-demo` 和侧栏 slug 改掉即可。

流程图数据在 [data/graph.json](./data/graph.json)，展示组件是通用的 `GuideFlowchart`。

## 截图怎么放

1. **少量、可进 Git**：放到 `docs/public/game/<slug>/`，JSON 的 `screenshot` 写 `/game/<slug>/foo.webp`。需要压缩时用仓库里已有的 `sharp`。
2. **多、大（游戏截图更常见）**：上传到七牛 `image-space.thebestxt.cc/website/game/<slug>/`，JSON 写完整 URL。密钥继续用本地 `qiniu.js`，不要提交。

JSON 只存 URL，页面不处理上传。
