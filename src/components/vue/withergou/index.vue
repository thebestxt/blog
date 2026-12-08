<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const START = new Date('2020-08-31T00:00:00')

const images = ref([
    'https://image-space.thebestxt.cc/website/0_preview/website/IMG_1803.JPG-super_compress',
    'https://image-space.thebestxt.cc/website/0_preview/website/IMG_2116.JPG-super_compress'
])
const imageIndex = ref(0)
const currentBgImage = computed(() => `url('${images.value[imageIndex.value]}')`)

const beginTime = '2020年08月31日 凌晨'
const toNow = ref('')

const pad = (n) => String(n).padStart(2, '0')

const calcToNow = () => {
    const now = new Date()
    let y = now.getFullYear() - START.getFullYear()
    let m = now.getMonth() - START.getMonth()
    let d = now.getDate() - START.getDate()
    let h = now.getHours() - START.getHours()
    let mi = now.getMinutes() - START.getMinutes()
    let sec = now.getSeconds() - START.getSeconds()

    if (sec < 0) { sec += 60; mi-- }
    if (mi < 0) { mi += 60; h-- }
    if (h < 0) { h += 24; d-- }
    if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
    if (m < 0) { m += 12; y-- }

    toNow.value = `${y} 年 ${m} 个月 ${d} 天 ${pad(h)} 小时 ${pad(mi)} 分 ${pad(sec)} 秒`
}

calcToNow()

let timer = null
let imageTimer = null

onMounted(() => {
    timer = setInterval(calcToNow, 1000)
    imageTimer = setInterval(() => {
        imageIndex.value = (imageIndex.value + 1) % images.value.length
    }, 5000)
})

onUnmounted(() => {
    clearInterval(timer)
    clearInterval(imageTimer)
})
</script>
<template>
    <div class="with-ergou-container">
        <div class="inner-container">
            <div class="begin">开始于 {{ beginTime }}</div>
            <div class="tonow">距今已经 {{ toNow }}</div>
        </div>
    </div>
</template>
<style lang="scss">
.with-ergou-container {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    // background-image: url('https://image-space.thebestxt.cc/website/0_preview/website/IMG_1803.JPG-super_compress');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    // filter: blur(115px);
    position: relative;
    &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        background: v-bind('currentBgImage') center/cover;
        filter: blur(10px);
        z-index: 10;
    }
    .inner-container {
        width: 100%;
        height: 100%;
        background-color: rgba($color: #000000, $alpha: 0.5);
        z-index: 11;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .begin {
            font-size: large;
            font-weight: bold;
        }
        .tonow {
            font-size: larger;
        }
    }
}
</style>