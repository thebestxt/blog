---
navbar: false
---

<script setup>
    import * as data from './data.js'
    import { useRouter } from 'vitepress'
    import { ElButton } from 'element-plus'

    const router = useRouter()

    const handleBack = () => {
        router.go(`/pages/vae20240803/`)
    }
</script>

<ElButton @click="handleBack">← 返回上一页</ElButton>

## 视频
<div>{{ data.video }}</div>

## 图片
<div>{{ data.photo }}</div>

