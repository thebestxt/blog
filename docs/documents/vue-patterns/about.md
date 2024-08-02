<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  {
    avatar: 'https://www.patterns.dev/img/pages/about/lydia.jpg',
    name: 'Lydia Hallie',
    title: 'Author',
    links: [
      { icon: 'github', link: 'https://www.theavocoder.com/' },
    ]
  },
  {
    avatar: 'https://www.patterns.dev/img/pages/about/addy.jpg',
    name: 'Addy Osmani',
    title: 'Author',
    links: [
      { icon: 'github', link: 'https://addyosmani.com/' },
    ]
  },
]
</script>

# Vue 设计模式

[英文版原版](https://www.patterns.dev/vue/)

历时一周翻译完了，英语水平亟待提升。

好多单词不认识，好多专业名词不知道怎么翻译。

一边翻 Vue 文档一边用谷歌翻译，总算是完成了。

感谢作者团队。

<VPTeamMembers size="small" :members="members" />
