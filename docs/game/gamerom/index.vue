<script setup>
import FcCn from './data/fc_cn.json'
import { computed } from 'vue'

const dirs = [
    {
        label: 'FC 中文游戏合集',
        value: 'fc_cn'
    },
    {
        label: 'FC 官方原版合集',
        value: 'fc_nointro'
    },
    {
        label: 'MD 中文游戏合集',
        value: 'md_cn'
    },
    {
        label: 'MD 官方原版合集',
        value: 'md_nointro'
    }
]

const list = computed(() => {
    return dirs.map(dir => {})
})

</script>

<template>
    <div class="gamerom-container">
        Game
    </div>
</template>

<style lang="scss">
.gamerom-index {
    .music-player-container,
    .VPDocFooter {
        display: none;
    }
}
</style>