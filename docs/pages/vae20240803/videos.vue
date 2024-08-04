<script setup>
import { video } from './data.js'
import { ElCard, ElTag, ElButton, ElMessageBox } from 'element-plus'
import { useRouter } from 'vitepress'

const router = useRouter()

const handleJump = (v, k) => {
    ElMessageBox.confirm(`跳转后就要面对超大的视频文件（${v.fileSize}）了哦（播放也算），确定有 wifi 吧？`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
    })
    .then(() => {
        router.go(`/pages/vae20240803/video_detail?index=${k}`)
        // window.open(v.fileUrl)
    })
    .catch(() => {
        // catch error
    })
}
</script>

<template>
    <div class="vae-dl240803-video-container">
        <el-card
            class="item"
            v-for="(v, k) in video"
            :key="k"
            style="max-width: 480px">
            <div class="title">
                {{ k - 0 + 1 }}.{{ v.title }}
                <el-tag v-if="v.title.indexOf('星座书上') > -1" type="danger">大连专供！！</el-tag>
            </div>
            <el-tag class="extra" type="info" v-show="v.extra">{{ v.extra }}</el-tag>
            <template #footer>
                <el-button v-if="v.fileUrl" type="primary" @click="handleJump(v, k)">预览/下载（{{ v.fileSize }}）</el-button>
                <el-tag type="danger" v-else>这个视频还没上传好</el-tag>
            </template>
        </el-card>
    </div>
</template>

<style lang="scss" scoped>
.vae-dl240803-video-container {
    .item {
        margin-bottom: 20px;
    }
}
</style>