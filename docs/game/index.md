---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
pageClass: game-index

hero:
  name: "XT 的游戏房"
  tagline: 又菜，又爱玩
  image:
    src: /game.png
    alt: XT_GAME
  actions:
    - theme: brand
      text: 关于：XT 的游戏房
      link: /game/about
    - theme: alt
      text: 《茶杯头 Cuphead》Wiki
      link: /game/cuphead/index/
    # - theme: alt
    #   text: 《崩坏：星穹铁道》成就
    #   link: /game/sr/index
    # - theme: alt
    #   text: 怀旧游戏 ROM 收藏
    #   link: /game/sr/index
      
features:
  - title: ✨ <a href="/game/sr/index" class="features-a">《崩坏：星穹铁道》成就</a>
    details: <a href="https://sr.mihoyo.com" target="_blank" class="features-a">这游戏</a>真好玩，所以把成就都记录了下来。但貌似最近不太爱玩了，最新的版本都没有更新。
  - title: 🎮 <a href="/game/gamerom/" class="features-a">怀旧游戏 ROM</a>
    details: 从 <a href="https://www.oldmantvg.net?form=thebestxt.cc" target="_blank" class="features-a">老男人游戏网</a> 搬运的资源，目前只有 FC 和 MD 的上千个 ROM，并且搬运到自己的 CDN 中提供下载。后续可能还会新增 PS1 的游戏 ROM 和模拟器。
  # - title: 🐱 为什么是 .cc
  #   details: 因为 CC 是我的大白猫啦
---

<style>
  .game-index .features-a{
    text-decoration: underline;
    color: #4c67c6;
  }
</style>
