<script setup>
import { computed, onMounted, ref } from 'vue'
import { awards } from './data'
import brand0 from './images/award_0.png'
import brand1 from './images/award_1.png'
import brand2 from './images/award_2.png'
import brand3 from './images/award_3.png'

const brands = [
    brand0,
    brand1,
    brand2,
    brand3
]

const props = defineProps({
    awardIndex: Number
})

const award = computed(() => {
    return awards[props.awardIndex]
})

const width = ref(400)
const height = ref(100)

const resize = () => {
    const screenWidth = window.innerWidth
    if (screenWidth < 960 && screenWidth > 450) {
        width.value = 400
        height.value = 100
    } else if (screenWidth < 450) {
        width.value = document.querySelector('.content-container').clientWidth
        height.value = width.value / 4
    } else {
        width.value = 400
        height.value = 100
    }
}

onMounted(() => {
    resize()
    window.addEventListener('resize', resize)
})
</script>
<template>
    <div class="award-brand-container" :style="{width: `${width}px`, height: `${height}px`}">
        <img class="award-brand-left" :src="brands[award.level.level]" alt="">
        <div class="award-brand-right">
            <div class="award-brand-name">{{ award.name }}</div>
            <div class="award-brand-describe">{{ award.describe }}</div>
        </div>
    </div>
</template>

<style lang="scss">
html.dark .award-brand-container {
    background-color: #95959D;
    .award-brand-name, .award-brand-describe {
        color: #1A1A1C;
    }
}
.award-brand-container {
    background-color: #202526;
    border-radius: 20px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-right: 24px;

    .award-brand-left {
        width: 50px;
        margin-left: 20px;
    }

    .award-brand-right {
        display: flex;
        flex-direction: column;
        margin-left: 20px;
        color: #fff;
        justify-content: space-between;

        .award-brand-name {
            font-size: large;
            font-weight: 700;
        }
        .award-brand-describe {
            font-size: small;
            margin-top: 10px;
        }
    }
}
</style>