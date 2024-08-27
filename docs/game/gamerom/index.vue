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

// const apiHost = 'http://127.0.0.1:7001'
const apiHost = 'https://mynbxuanbro.thebestxt.cc'
const init = () => {
    list.value = dirs.map(dir => {
        return {
            label: dir.label,
            value: dir.value,
            games: dir.games.map(game => {
                return {
                    name: game.key.replaceAll(`gamerom/${dir.value}/`, '').replaceAll('.zip', ''),
                    key: game.key,
                    url: `${apiHost}/blog/gamerom/log?data=${btoa(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}&mode=check`,
                    hash: game.hash,
                    fsize: game.fsize,
                    mimeType: game.mimeType
                }
            }).filter(v => !!v.name)
        }
    })
}

const handleNav = (v) => {
    const top = document.getElementById(`category-title-${v.value}`).offsetTop
    console.log(v, top)
    
    window.scrollTo({
        behavior: 'smooth',
        top
    })
}
onMounted(() => {
    init()
})
</script>

<template>
    <div class="gamerom-container">
        <div class="column">
            <h3 class="column-title">导航</h3>
            <div
                v-for="(v, k) in list"
                :key="k"
                class="column-item"
                @click="handleNav(v)">
                {{ v.label }} (共{{ v.games.length }}个)
            </div>
        </div>
        <div
            v-for="(v, k) in list"
            :key="k"
            class="game-category">
            <!-- <slot class="category-title" name="categoryTitle" :cv="v.value" :cl="v.label"></slot> -->
            <h3 :id="`category-title-${v.value}`">{{ v.label }}</h3>
            <table :class="['game-table', `game-table-${v.value}`]">
                <tr>
                    <th>游戏名</th>
                    <th>Hash</th>
                    <th>文件大小</th>
                    <th>文件类型</th>
                </tr>
                <tr
                    v-for="(vv, kk) in v.games"
                    :key="kk">
                    <td><a :href="vv.url" target="_blank">{{ vv.name }}</a></td>
                    <td>{{ vv.hash }}</td>
                    <td>{{ vv.fsize }}</td>
                    <td>{{ vv.mimeType }}</td>
                </tr>
            </table>
        </div>
    </div>
</template>

<style lang="scss">
.gamerom-index {
    .music-player-container,
    .VPDocFooter {
        display: none;
    }

    .gamerom-container {
        .column {
            .column-title {
                margin-bottom: 20px;
            }
            .column-item {
                cursor: pointer;
                font-weight: 700;
                &:hover {
                    text-decoration: underline
                }
            }
        }
    }
}
</style>