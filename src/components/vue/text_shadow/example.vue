<script setup>
const props = defineProps({
    s: 0
})
</script>
<template>
    <div :class="[`text-stroke-eg-${s}`]">
        thebestxt.cc
    </div>
</template>

<style lang="scss">
.text-stroke-eg-1 {
    height: 66px;
    line-height: 66px;
    color: #000;
    font-size: xx-large;
    background-color: grey;
    text-shadow:
        0 -2px #fff,
        2px 0 #fff,
        0 2px #fff,
        -2px 0 #fff,
        -2px -2px #fff,
        2px 2px #fff,
        2px -2px #fff,
        -2px 2px #fff
}
.text-stroke-eg-2 {
    height: 66px;
    line-height: 66px;
    color: transparent;
    font-size: xx-large;
    background-color: grey;
    text-shadow:
        0 -2px #fff,
        2px 0 #fff,
        0 2px #fff,
        -2px 0 #fff,
        -2px -2px #fff,
        2px 2px #fff,
        2px -2px #fff,
        -2px 2px #fff
}
.text-stroke-eg-3 {
    height: 66px;
    line-height: 66px;
    color: #000;
    font-size: xx-large;
    background-color: grey;
    -webkit-text-stroke: 2px #fff;
}
</style>