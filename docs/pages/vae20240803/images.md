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

# 图片

正在准备中

<ElButton @click="handleBack">← 返回上一页</ElButton>