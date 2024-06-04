<script setup>
import { ref, onMounted } from 'vue'
const props = defineProps({
    aid: {
        type: Number,
        default: 580522564
    },
    bvid: {
        type: String,
        default: 'BV1364y1n7ux'
    },
    cid: {
        type: Number,
        default: 1389706544
    }, 
    p: Number
})

const width = ref(880)
const height = ref(495)
const resize = ()  => {
    // 880 x 495
    width.value = document.querySelector('.content-container').clientWidth
    height.value = width / 880 * 495
}

onMounted(() => {
    resize()
    window.addEventListener('resize', resize)
})
</script>

<template>
    <div class="bili-video-container" :style="{width: `${width}px`, height: `${height}px`}">
        <iframe
            class="bili-video-iframe"
            :src="`//player.bilibili.com/player.html?aid=${props.aid}&bvid=${props.bvid}&cid=${props.cid}&p=${props.p}`"
            scrolling="no"
            border="0"
            frameborder="no"
            framespacing="0"
            allowfullscreen="true">
        </iframe>
    </div>
</template>
<style lang="scss">
.bili-video-container {
    .bili-video-iframe {
        width: 100%;
        height: 100%;
    }
}
</style>