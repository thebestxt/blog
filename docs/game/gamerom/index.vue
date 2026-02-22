<script setup>
import { ref, onMounted } from 'vue'

import { ElTabPane, ElTabs } from 'element-plus'

import FcCn from './data/fc_cn.json'
import FcNi from './data/fc_nointro.json'
import MdCn from './data/md_cn.json'
import MdNi from './data/md_nointro.json'
import SfcOfc from './data/sfc_official.json'
import SfcCn from './data/sfc_cn.json'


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
    },
    {
        label: 'SFC 官方原版合集',
        value: 'sfc_official',
        games: SfcOfc
    },
    {
        label: 'SFC 中文游戏合集',
        value: 'sfc_cn',
        games: SfcCn
    },
].map(v => {
    return {
        ...v,
        games: v.games.map(game => {
            return {
                name: game.key.replaceAll(`gamerom/${v.value}/`, '').replaceAll('.zip', ''),
                key: game.key,
                url: `${apiHost}/blog/gamerom/log?data=${btoa(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}&mode=check`,
                tryUrl: `${tryHost}/run/${btoa(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}`,
                hash: game.hash,
                fsize: game.fsize,
                mimeType: game.mimeType
            }
        }).filter(v => !!v.name)
    }
})
const currentDir = ref('fc_cn')
const list = ref([])

const strToBase64 = (str) => {
    // 字符串转为 UTF-8 编码的字节数组
    const encoder = new TextEncoder();
    const bytes = encoder.encode(str);
    
    // 转换字节数组为 base64
    let binary = '';
    bytes.forEach(byte => binary += String.fromCharCode(byte));
    return btoa(binary);
}


// const apiHost = 'http://127.0.0.1:7001'
const apiHost = 'https://mynbxuanbro.thebestxt.cc'
const tryHost = 'http://simulator.thebestxt.cc'
// const init = () => {
//     list.value = dirs.map(dir => {
//         return {
//             label: dir.label,
//             value: dir.value,
//             games: dir.games.map(game => {
//                 return {
//                     name: game.key.replaceAll(`gamerom/${dir.value}/`, '').replaceAll('.zip', ''),
//                     key: game.key,
//                     url: `${apiHost}/blog/gamerom/log?data=${strToBase64(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}&mode=check`,
//                     tryUrl: `${tryHost}/run/${strToBase64(JSON.stringify({...game, key: encodeURIComponent(game.key)}))}`,
//                     hash: game.hash,
//                     fsize: game.fsize,
//                     mimeType: game.mimeType
//                 }
//             }).filter(v => !!v.name)
//         }
//     })
// }

const handleNav = (v) => {
    const top = document.getElementById(`category-title-${v.value}`).offsetTop
    console.log(v, top)
    
    window.scrollTo({
        behavior: 'smooth',
        top
    })
}
onMounted(() => {
    // init()
})
</script>

<template>
    <div class="gamerom-container">
        <el-tabs v-model="currentDir">
            <el-tab-pane
                v-for="(v, k) in dirs"
                :key="k"
                :label="`${v.label}(${v.games.length}个)`"
                :name="v.value">
                <table :class="['game-table', `game-table-${v.value}`]">
                    <tr>
                        <th>游戏名</th>
                        <th>Hash</th>
                        <th>文件大小</th>
                        <th>文件类型</th>
                        <!-- <th v-show="[
                            'fc_cn',
                            'fc_nointro',
                        ].includes(currentDir)">在线玩</th> -->
                    </tr>
                    <tr
                        v-for="(vv, kk) in v.games"
                        :key="kk">
                        <td>
                            <a :href="vv.url" target="_blank">{{ vv.name }}</a>
                            <br>
                            <a v-show="[
                                'fc_cn',
                                'fc_nointro',
                            ].includes(currentDir)" :href="vv.tryUrl" target="_blank">在线玩</a>
                        </td>
                        <td>{{ vv.hash }}</td>
                        <td>{{ vv.fsize }}</td>
                        <td>{{ vv.mimeType }}</td>
                        <!-- <td v-show="[
                            'fc_cn',
                            'fc_nointro',
                        ].includes(currentDir)"><a :href="vv.tryUrl" target="_blank">在线玩</a></td> -->
                    </tr>
                </table>
            </el-tab-pane>
        </el-tabs>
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