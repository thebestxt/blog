<script setup>
import { ref, onMounted } from 'vue'

import FcCn from './data/fc_cn.json'
import FcNi from './data/fc_nointro.json'
import MdCn from './data/md_cn.json'
import MdNi from './data/md_nointro.json'

const dirs = [
    {
        label: 'FC 中文游戏合集',
        value: 'fc_cn',
        games: FcCn
    },
    {
        label: 'FC 官方原版合集',
        value: 'fc_nointro',
        games: FcNi
    },
    {
        label: 'MD 中文游戏合集',
        value: 'md_cn',
        games: MdCn
    },
    {
        label: 'MD 官方原版合集',
        value: 'md_nointro',
        games: MdNi
    }
]

const list = ref([])

const init = () => {
    list.value = dirs.map(dir => {
        return {
            label: dir.label,
            value: dir.value,
            games: dir.games.map(game => {
                return {
                    name: game.key.replaceAll(`gamerom/${dir.label}/`, '').replaceAll('.zip', ''),
                    key: game.key,
                    url: `http://127.0.0.1:7001/blog/gameroom/log?data=${btoa(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}`,
                    hash: game.hash,
                    fsize: game.fsize,
                    mimeType: game.mimeType
                }
            })
        }
    })
}
onMounted(() => {
    init()
})
</script>

<template>
    <div class="gamerom-container">
        <div
            v-for="(v, k) in list"
            :key="k"
            class="game-category">
            <div class="category-title">{{ v.label }}</div>
        </div>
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