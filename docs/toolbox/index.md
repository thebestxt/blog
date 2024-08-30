---
layout: home

hero:
  name: "工具箱"
  tagline: 一些实用性小功能，为了自用，集成在这里
---

<script setup>
import { toolboxList } from '../../.vitepress/sidebar/toolboxSidebar'
</script>

# 工具箱导航

<ul>
    <li v-for="(v, k) in toolboxList" :key="k">
        <a :href="`/toolbox/${v.link}`">{{ v.text }}</a>
    </li>
</ul>