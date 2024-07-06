---
# https://vitepress.dev/reference/default-theme-home-page
layout: page
# navbar: false
footer: false

hero:
  name: "TheBestXT.cc"
  tagline: 学习笔记以及各种记录
  image:
    src: /homepageLogo.jpg
    alt: XT
  actions:
    - theme: brand
      text: 开始阅读
      link: /frontend/frontend/
    - theme: alt
      text: 关于我：xt
      link: /pages/about
      
features:
  - title: ✨ 友情链接
    details: 这里是<a class="link" href="/pages/friends">友情链接</a><br/>虽然我很菜，但是也希望可以和更多人交换友链。<br/>如果你想和我交换友链，请发送邮件到 <a class="link" href="mailto:xt@thebestxt.cc">xt@thebestxt.cc</a>
  - title: 📃 作品站
    details: 这里是我的 <a class="link" href="/pages/children">作品站</a><br/>虽然菜，但还没放弃创造。
  - title: 🐱 为什么是 .cc
    details: 因为 CC 是我的大白猫啦
---
<script setup>

import HomepageIndex from './index.vue'
</script>

<HomepageIndex></HomepageIndex>
<style>
  .link {
    color: #1086FA;
  }
</style>

