---
navbar: false
outline: [2, 3]
---

<script setup>
    import Lyrics from './lyrics.vue'
    import Images from './images.vue'
    import { ElButton } from 'element-plus'
    import { useRouter } from 'vitepress'
    const router = useRouter()

    const handleBack = () => {
        router.go(`/pages/vae20240803/`)
    }
</script>

# 图片

<ElButton @click="handleBack">← 返回上一页</ElButton>

## 歌词图片

<Lyrics></Lyrics>

## 其它

<Images></Images>