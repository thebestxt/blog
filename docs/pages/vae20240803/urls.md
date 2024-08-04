---
navbar: false
outline: [2, 3]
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

### 提词器
<div>{{ data.photo.lyric }}</div>

### 其它图片
<div>{{ data.photo.photos }}</div>

