---
navbar: false
---

<script setup>
    import Videos from './videos.vue'
    import { ElButton, ElMessageBox } from 'element-plus'
    import { useRouter } from 'vitepress'
    const router = useRouter()

    const handleJump = url => {
        router.go(url)
    }

    const handleJumpWithMessage = url => {
        ElMessageBox.confirm(`下一个页面有超多图片，还都是相机拍摄的原图，如果用流量的话大约需要1G 左右。点击确定就会跳转。`, {
            confirmButtonText: '确定',
            cancelButtonText: '取消'
        })
        .then(() => {
            router.go(url)
        })
        .catch(() => {
            // catch error
        })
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
<ElButton type="primary" @click="handleJumpWithMessage('/pages/vae20240803/images')">图片列表</ElButton>

如果你正在用电脑，或者你会使用手机下载文件，我更推荐你

<ElButton type="primary" @click="handleJump('/pages/vae20240803/urls')">查看全部下载链接</ElButton>

## 下载方法

### 电脑用户

直接点下载按钮就行了。

### 苹果用户

使用 safari 浏览器打开这个网站，在「预览和下载」页面中点击下载，此时视频会自己在全屏播放。

![alt text](image.png)

点击这个按钮使用画中画播放。

![alt text](image-1.png)

然后下面的菜单会弹出来，往下滑选择「储存到文件」。

![alt text](image-2.png)

找到合适的位置，点右上角「存储」。

![alt text](image-3.png)

然后到手机自带的「文件」app 中查看，视频文件应该已经在下载了。

下载完成后在「文件」app 中可以把视频存储到相册。

### 安卓用户

应该打开视频长按就能保存吧。。