<script setup>
import { onMounted } from 'vue'
const cursorImgUrl = '/cursor.svg'

onMounted(() => {
    const C = document.querySelector('.custom-cursor')
    let rad = 0
    window.onmousemove = e => {
        if (Math.abs(e.movementX) + Math.abs(e.movementY) < 3) return
        rad = Math.atan2(e.movementX, -e.movementY)
        C.style.transform  = `translateX(${e.clientX}px) translateY(${e.clientY}px) rotate(${rad}rad)`
    }
})
</script>

<template>
    <img class="custom-cursor" :src="cursorImgUrl">
</template>

<style lang="scss">
html {
    cursor: none;
    &:hover {
        cursor: none;
    }
}
.custom-cursor {
    width: 35px;
    height: 35px;
    position: fixed;
    z-index: 1000;
    margin-left: -12px;
    transition: transform linear .01s;
    transform-origin: center top;
}
</style>