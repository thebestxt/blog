---
navbar: false
---

<script setup>
    import Videos from './videos.vue'
    import { ElButton } from 'element-plus'
    import { useRouter } from 'vitepress'
    const router = useRouter()

    const handleBack = () => {
        router.go(`/pages/vae20240803/`)
    }
</script>

# 视频

<ElButton @click="handleBack">← 返回上一页</ElButton>

这个页面只提供视频的信息，你可以选择某一个视频，点击按钮进去预览和下载。

每个视频的文件都很大，文件具体大小标注在预览/下载按钮上了。

点击按钮跳转到下一个页面。下个页面就开始走流量了哦。请一定在有 wifi 的环境下观看。

<Videos></Videos>