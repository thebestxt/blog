<script setup>
import { video } from './data.js'
import { onMounted, ref, computed } from 'vue'
import { ElButton } from 'element-plus'

const index = ref(0)

import { useRouter } from 'vitepress'
const router = useRouter()


const getParameterByName = (name, url) => {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&')
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

onMounted(() => {
    const _index = getParameterByName('index')
    index.value = _index ? _index - 0 : 0
})

const currentVideo = computed(() => {
    const findVideo = video[index.value]
    return findVideo ? findVideo : {}
})

const handleDownload = () => {
    console.log('currentVideo.fileUrl', currentVideo.value.fileUrl)
    const link = document.createElement('a')
    link.href = currentVideo.value.fileUrl
    link.setAttribute('download', '')

    document.body.appendChild(link)

    link.click()

    document.body.removeChild(link)
}

const handleJump = k => {
    router.go(`/pages/vae20240803/video_detail?index=${k}`)
}

const handleBack = () => {
    router.go(`/pages/vae20240803/videos`)
}
</script>

<template>
    <div class="vae-video-detail-container">
        <h3 style="margin-bottom: 20px; margin-right: 20px;"> <el-button size="mini" @click="handleBack">← 返回视频列表</el-button> {{ currentVideo.title }}</h3>
        <video autoplay loop muted playsinline controls>
            <source :src="currentVideo.fileUrl" type="video/mp4">
        </video>
        <el-button style="margin-top: 20px;" type="primary" @click="handleDownload">下载（{{ currentVideo.fileSize }}）</el-button>

        <h3>全部</h3>

        <div class="all">
            <el-button
                class="all-item"
                v-for="(v, k) in video"
                type="primary"
                @click="handleJump(k)">
                {{ v.title }} （{{ v.fileSize }}）
            </el-button>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.vae-video-detail-container {
    .all {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;

        .all-item {
            margin: 10px 5px;
        }
    }
    
}
</style>