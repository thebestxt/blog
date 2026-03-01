<script setup>
// import SparkMD5 from "spark-md5"
import { provide, ref, onMounted } from 'vue'
import { useRouter, useData } from 'vitepress'

import DefaultTheme from 'vitepress/theme'
const { Layout } = DefaultTheme

import envFlag from '../../components/envFlag.vue'
import TftSidebarSelect from '../../components/TftSidebarSelect.vue'

// import MusicPlayer from '../../components/MusicPlayer.vue'
// import CommentArea from '../../components/CommentArea.vue'
// import Chatroom from '../../components/chatroom.vue'

import { useWebsiteLog } from "../../components/websiteLog.js"

// import CustomCursor from '../../components/CustomCursor.vue'

const router = useRouter()
// const xtVpRouterBeforeChangeStack = ref({})
router.onBeforeRouteChange = to => {
    const websiteLog = useWebsiteLog()
    websiteLog.log()
    // Object.values(xtVpRouterBeforeChangeStack.value).forEach(v => {
    //     v && v(to)
    // })
}
// const onBeforeRouteChange = (fn, label = null) => {
//     if (!label) {
//         label = SparkMD5.hash(`${Date.parse(new Date())}`)
//     }
//     xtVpRouterBeforeChangeStack.value[label] = fn
// }
// provide('onBeforeRouteChange', onBeforeRouteChange)

// const xtVpRouterAfterChangeStack = ref({})
// router.onAfterRouteChanged = to => {
    // Object.values(xtVpRouterAfterChangeStack.value).forEach(v => {
    //     v && v(to)
    // })
// }
// const onAfterRouteChange = (fn, label = null) => {
//     if (!label) {
//         label = SparkMD5.hash(`${Date.parse(new Date())}`)
//     }
//     xtVpRouterAfterChangeStack.value[label] = fn
// }
// provide('onAfterRouteChange', onAfterRouteChange)

onMounted(() => {
    const websiteLog = useWebsiteLog()
    websiteLog.log()
})

</script>

<template>
    <!-- 长毛象认证 -->
    <Teleport to="head">
        <link rel="me" href="https://m.cmx.im/@thebestxt">Mastodon</link>
        <meta name="fediverse:creator" content="@thebestxt@m.cmx.im">
    </Teleport>

    <!-- adsence 验证 -->
    <Teleport to="head">
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7124326063252530" crossorigin="anonymous"></script>
    </Teleport>

    <envFlag />
    <!-- 自定义鼠标指针 -->
    <!-- <CustomCursor/> -->
    <!-- <Chatroom></Chatroom> -->
    <!-- 一系列需要单独处理的页面 -->
     <!-- 相册 -->
    <template v-if="$frontmatter.layout === 'free'">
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
        <template #sidebar-nav-before>
            <TftSidebarSelect></TftSidebarSelect>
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