<script setup>
import { ref, computed, onMounted } from 'vue'
import moment from 'moment'

const images = ref([
    'https://image-space.thebestxt.cc/website/0_preview/website/IMG_1803.JPG-super_compress',
    'https://image-space.thebestxt.cc/website/0_preview/website/IMG_2116.JPG-super_compress'
])
const imageIndex = ref(0)
const currentBgImage = computed(() => `url('${images.value[imageIndex.value]}')`)

const beginTime = ref(moment('2020-08-31 00:00:00').format('YYYY年MM月DD日 凌晨'))
const toNow = ref('')

const calcToNow = () => {
    const _toNow = moment.duration(moment().diff(moment('2020-08-31 00:00:00'), 'millisecond'))
    toNow.value = [
        `${_toNow.years()} 年`,
        `${_toNow.months()} 个月`,
        `${_toNow.days()} 天`,
        `${_toNow.hours()} 小时`,
        `${_toNow.minutes()} 分`,
        `${_toNow.seconds()} 秒`,
    ].join(' ')
}

calcToNow()


onMounted(() => {
    setInterval(() => {
        calcToNow()
    }, 1000)
    setInterval(() => {
        if (imageIndex.value === images.value.length - 1) {
            imageIndex.value = 0
        } else {
            imageIndex.value ++
        }
    }, 5000);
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