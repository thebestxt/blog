<script setup>
import { ref, computed } from 'vue'
const props = defineProps({
    src: String
})

const videoPrefix = ref('https://image-space.thebestxt.cc/website')

const sssrc = computed(() => `${videoPrefix.value}/${props.src}`)
</script>
<template>
    <video width="100%" :src="sssrc" autoplay="" controls="" playsinline="" loop=""><source :src="sssrc" type="video/mp4"></video>
</template>