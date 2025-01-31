<script setup>
import SparkMD5 from "spark-md5"
import { provide, ref } from 'vue'
import { useRouter, useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import MusicPlayer from '../../components/MusicPlayer.vue'
import envFlag from '../../components/envFlag.vue'
// import CommentArea from '../../components/CommentArea.vue'

const { Layout } = DefaultTheme
const router = useRouter()
const xtVpRouterBeforeChangeStack = ref({})
router.onBeforeRouteChange = to => {
    Object.values(xtVpRouterBeforeChangeStack.value).forEach(v => {
        v && v(to)
    })
}
const onBeforeRouteChange = (fn, label = null) => {
    if (!label) {
        label = SparkMD5.hash(`${Date.parse(new Date())}`)
    }
    xtVpRouterBeforeChangeStack.value[label] = fn
}
provide('onBeforeRouteChange', onBeforeRouteChange)

const xtVpRouterAfterChangeStack = ref({})
router.onAfterRouteChanged = to => {
    Object.values(xtVpRouterAfterChangeStack.value).forEach(v => {
        v && v(to)
    })
}
const onAfterRouteChange = (fn, label = null) => {
    if (!label) {
        label = SparkMD5.hash(`${Date.parse(new Date())}`)
    }
    xtVpRouterAfterChangeStack.value[label] = fn
}
provide('onAfterRouteChange', onAfterRouteChange)


</script>

<template>
    <envFlag />
    <!-- 相册页面单独处理 -->
  <template v-if="$frontmatter.PhotoLayout === true">
    <Content></Content>
  </template>
  <Layout v-else>
    <!-- <template #nav-bar-content-after>
      <ElButton type="primary" size="small">登录 thebestxt.cc</ElButton>
    </template> -->
    <template #nav-bar-content-after>
        <!-- <MusicPlayer></MusicPlayer> -->
    </template>
    <template #doc-after>
      <!-- <CommentArea></CommentArea> -->
    </template>
  </Layout>
</template>
<style lang="scss">
.VPImage.image-src {
    margin: 10px 0;
    border-radius: 50%;
}
.VPLink.link.link[rel="divide_bottom"] {
    border-bottom: 1px solid var(--vp-c-divider);
    padding-bottom: 10px;
    margin-bottom: 10px;
}
</style>