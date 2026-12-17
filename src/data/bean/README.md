# Bean 数据说明

Bean 的页面是 `/bean/`。数据分这几部分：

- `records/<分类>.ts`：手写记录，每个分类一个对象数组。
- `resolved.json`：`作品名 → dataId` 的解析结果，由脚本在终端确认后写入。可以手动改。
- `works/<分类>.json`：脚本抓取到的作品信息，**不要手改**。
- 图片下载到 `public/bean/<分类>/`。

分类：`movie`（电影）、`tv`（电视剧）、`book`（书）、`game`（游戏）、`show`（演出）、`album`（音乐专辑）。

## 只填作品名

现在不需要先找平台 ID。只填 `title` 就行：

```ts
{
  title: '肖申克的救赎',
  date: '2024-01-01',
  note: '在家和爸妈一起看的',
  rating: 9.5, // 0–10，支持 0.5
  review: '希望是美好的，也许是人间至善。',
}
```

运行 `pnpm bean:fetch` 后，脚本会按分类去对应平台搜索，在控制台里列出候选，你用上下键选择、回车确认：

```
正在搜索「肖申克的救赎」（电影）...
? 为「肖申克的救赎」选择电影
❯ [TMDB → IMDb] 肖申克的救赎 (1994)
  都不是 / 取消
```

确认后，脚本会把选中的 ID 写进 `resolved.json`，例如：

```json
{
  "movie": {
    "肖申克的救赎": "imdb:tt0111161"
  }
}
```

然后继续抓取作品信息。下次运行就不会再问这个名字。

搜索源：

| 分类 | 搜索源 | 确认后的 dataId |
| --- | --- | --- |
| 电影 / 电视剧 | TMDB 搜索，再解析 IMDb ID | `imdb:tt...` |
| 书 | Google Books、Open Library | `googlebooks:...` / `openlibrary:...` |
| 游戏 | Steam 商店、RAWG；配置了 Twitch 凭据时再加 IGDB | `steam:...` / `rawg:...` / `igdb:...` |
| 音乐专辑 | 网易云音乐、MusicBrainz | `netease:...` / `musicbrainz:...` |
| 演出 | 没有稳定公开的搜索源 | 手动填 `work`，见下文 |

- 某个搜索源没有配置 Key 或临时失败，其他源仍然会显示；失败原因会打印出来。
- RAWG 需要 `RAWG_API_KEY`；IGDB 只有配置了 `IGDB_CLIENT_ID` 和 `IGDB_CLIENT_SECRET` 时才会出现在游戏搜索里。
- 如果候选都不对，选“都不是 / 取消”，或先把记录里的 `title` 改得更完整再运行。
- 如果选错了，删掉 `resolved.json` 里对应的那一行，或直接给记录填 `dataId`（`dataId` 优先于解析结果）。
- 改了记录的 `title` 后，旧标题的映射会留在 `resolved.json` 里，新标题会重新搜索；不再使用的旧行可以手动删掉。
- 同名记录会共用同一个解析结果和作品信息，适合“二刷”“重看”。如果同名但其实是不同作品，给其中至少一条直接填 `dataId`。
- `--dry-run` 只报告待解析的标题，不会搜索，也不会弹出交互。

## 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 二选一 | 作品名。只填它也可以，脚本会搜索并让你确认 |
| `dataId` | 二选一 | `来源:原始ID`，填了就不搜索。优先级高于 `resolved.json` |
| `date` | 否 | 看 / 玩 / 读 / 听 / 观演的时间；字符串是时间点，数组是 `[开始, 结束]` 起止时间 |
| `note` | 否 | 备注，例如“在家”“电影院”“和朋友一起” |
| `rating` | 否 | 0–10，支持 0.5 |
| `review` | 否 | 我的评论，会保留换行 |
| `work` | 否 | 手动填写作品信息，主要用于演出或找不到的作品 |

`title` 和 `dataId` 至少填一个。也可以两个都填：`dataId` 用来抓取，`title` 用来在还没抓到信息时显示。

### 起止时间

`date` 支持两种写法：

```ts
date: '2024-01-01'                         // 时间点
date: ['2024-01-01', '2024-03-01']         // 起止时间：[开始, 结束]
```

页面上分别显示为“观看于 2024-01-01”和“观看于 2024-01-01 至 2024-03-01”。数组记录按结束时间参与列表排序；只有一个日期时按那个日期排序。

`dataId` 的格式是 `来源:原始ID`，例如：

| 分类 | 来源前缀 | 原始 ID 去哪找 |
| --- | --- | --- |
| 电影 / 电视剧 | `imdb` | IMDb 页面地址里的 `tt...` |
| 书 | `googlebooks` | Google Books 页面地址里的 volumeId |
| 书 | `openlibrary` | Open Library 页面地址里的 edition/work ID，如 `OL25840916M` |
| 游戏 | `steam` | Steam 商店地址里的 App ID |
| 游戏 | `rawg` | RAWG 游戏页地址里的 game ID（纯数字） |
| 游戏 | `igdb` | IGDB 游戏页的 game ID（纯数字） |
| 音乐专辑 | `netease` | 网易云音乐专辑地址里的 ID |
| 音乐专辑 | `musicbrainz` | MusicBrainz 的 release 或 release-group MBID |
| 任意分类 | `manual` | 自己起一个稳定的 slug，作品信息写在 `work` 里 |

## 演出和手动作品信息

演出没有搜索源，直接填 `title` 和 `work`；脚本会跳过解析和抓取：

```ts
{
  title: '某场演出',
  date: '2024-05-01',
  note: '体育馆二层看台',
  rating: 9,
  review: '……',
  work: {
    year: 2024,
    companyLabel: '演出场地',
    company: ['某某体育馆'],
    info: [
      { label: '艺人', value: '某某' },
      { label: '城市', value: '沈阳' },
    ],
    overview: '……',
    image: '/bean/show/你的图片.jpg',
  },
}
```

也可以用 `manual:...` 作为 `dataId`，效果一样；`manual:` 记录不会触发抓取。

其他分类里，如果某个作品在所有搜索源都找不到，也可以直接加 `work` 手填。手动图片放在 `public/bean/show/` 等目录下，`work.image` 写站内路径；也可以直接写外链。

## 抓取脚本

```bash
# 解析标题，然后抓取未转储的作品
pnpm bean:fetch

# 只列出待解析标题和未转储项，不搜索、不交互
pnpm bean:fetch --dry-run

# 强制刷新指定作品
pnpm bean:fetch --force imdb:tt0111161

# 只处理一个分类
pnpm bean:fetch --category movie
```

默认流程：

1. 对照 `records` 和 `resolved.json`，找出只填了 `title` 且还没解析的记录。
2. 按分类搜索候选，在终端里让你确认，把选中结果写进 `resolved.json`。
3. 对照 `records`、`resolved.json` 和 `works`，抓取缺失的作品信息。

以下情况都算“未转储”：

- `works` 里没有这条 `dataId`
- `works` 里缺少标题
- `works` 里写了本地图片路径，但 `public` 下找不到这张图

`--force` 后只会刷新指定作品，不处理其他缺失项。只传原始 ID（如 `tt0111161`）时，如果恰好只匹配到一条记录，也可以定位；同一条作品被多条记录引用时只会刷新一次。

脚本不会修改 `records/`。它会写 `resolved.json`、`works/` 和 `public/bean/`。抓取失败的作品不会写入 `works/`，下次运行会重试；失败原因会打印出来。

如果当前不是交互式终端（例如在 CI 里运行），只填 `title` 的记录不会被解析，脚本会提示并继续处理其他已解析的作品。请在本地终端里运行以使用选择界面。

## 凭据

脚本会在项目根目录读取 `.env`（参考 `.env.example`）：

```bash
# 电影 / 电视剧（搜索和抓取都需要）
TMDB_API_KEY=
# 或者使用 TMDB v4 Read Access Token
# TMDB_ACCESS_TOKEN=

# 书（可选）
GOOGLE_BOOKS_API_KEY=

# 游戏（RAWG 推荐；需要免费 API Key）
RAWG_API_KEY=

# 游戏（IGDB 可选；需要 Twitch 凭据，配置后才参与搜索）
IGDB_CLIENT_ID=
IGDB_CLIENT_SECRET=
```

- TMDB：注册后在账号设置里申请 API Key（v3 auth）或 Read Access Token（v4 auth）。
- RAWG：在 https://rawg.io/apidocs 注册账号并点 Get API Key；免费计划是非商业用途，要求页面回链 RAWG（Bean 页面底部已经加了链接）。
- IGDB：在 Twitch 开发者后台创建应用，拿 Client ID 和 Client Secret。
- 网易云、MusicBrainz、Steam、Open Library、Google Books 不强制要求 Key。
- 游戏搜索默认走 Steam + RAWG；如果以后解决了 Twitch 2FA，可以把 IGDB 凭据填上，它会自动加入游戏搜索。
- 网易云使用的是非官方接口，可能随站点变化失效；失效时可以换 MusicBrainz，或用 `manual:` / `work`。
- Z-Library / 豆瓣没有稳定公开的 API，目前没有接入。

## 网络 / 代理

如果报错里有 `fetch failed`、`UND_ERR_CONNECT_TIMEOUT` 或连接超时，通常是终端访问不了境外接口，而不是 Key 不对。Node 内置的 `fetch` 不会自动使用 macOS 系统代理。

`bean:fetch` 脚本已经设置了 `NODE_USE_ENV_PROXY=1`，但仍需要运行脚本的地方有代理地址。先把代理变量写进项目根目录的 `.env`（或者在本机终端里 `export`）：

```bash
http_proxy=http://127.0.0.1:7890
https_proxy=http://127.0.0.1:7890
```

端口和地址按你本机代理客户端改，例如 Clash 默认常用 `7890`。然后重新运行：

```bash
pnpm bean:fetch
```

如果 TMDB 的 Key 无效，会看到 `401` 和 `Invalid API key`；如果是 `fetch failed` / 连接超时，优先检查代理。可以用 `env | grep -i proxy` 看当前终端有没有代理变量。

## 页面行为

- 有 `dataId` 时，`works` 按 `dataId` 合并；`resolved.json` 只负责把标题解析成 `dataId`。
- 有 `work` 时优先使用手写的作品信息。
- 只填了 `title`、还没跑脚本时，页面先显示标题和“作品信息待抓取”，不会显示成空白。
- 页面上按你的 `date` 或起止时间的结束日期倒序排列。
- 点条目打开详情弹窗，能看到完整简介、完整评论和原始数据源链接。
- 图片加载失败或没有抓到时显示分类字占位图。
