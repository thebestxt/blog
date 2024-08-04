---
navbar: false
---

<script setup>
    import Videos from './videos.vue'
    import { ElButton } from 'element-plus'
    import { useRouter } from 'vitepress'
    const router = useRouter()

    const handleJump = url => {
        router.go(url)
    }
</script>

# 资源下载：许嵩呼吸之野巡回演唱会大连站

欢迎来我的网站。

我是 xt，一位业余摄影师和游戏主播。

主业是前端开发工程师，所以有了将资源以这种方式呈现给你的机会。

我主张包容与共享，所以希望你拿到了资源后也不要以此牟利。

这场演唱会我在内场 B1 区的第 12 排。

视频的拍摄设备是 `iPhone 15pro`。

视频格式全部使用 `4k 60fps` 拍摄，所以文件可能会有一些大。👉👈

图片是用 佳能 EOS R10 拍摄，光圈统一使用 5.6。因为前面要拍视频后面要拍提词板，实在忙不过来了。

点击下面的按钮查看列表。由于文件特别大，将要可能因为加载视频花费流量之前我会给出提醒。

视频最好是直接下载，因为预览很卡，因为文件太大了 👉👈。

## 开始

<ElButton type="primary" @click="handleJump('/pages/vae20240803/videos')">视频列表</ElButton>
<ElButton type="primary" @click="handleJump('/pages/vae20240803/images')">图片列表</ElButton>