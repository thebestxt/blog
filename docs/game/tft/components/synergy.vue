<script setup>
import { ref, onMounted } from 'vue'
import { useTft } from '../scripts/useTft'
import { ElCard, ElAffix, ElSwitch, ElPopover, ElLink } from 'element-plus'

const tft = useTft()
const trait = ref([])
const chess = ref([])

const getNumStyle = (numList, index2) => {
    const colors = tft.numListToColors[numList] || tft.numListToColors.default
    const color = colors[index2]
    return { backgroundColor: color.bg, borderColor: color.border, color: color.color }
}

/**
 * 切换开关
 * 0 是职业
 * 1 是特质
 */
const type = ref(0)

/**
 * 使用羁绊 ID 获取棋子列表
 * @param checkId 
 */
const findChessesByCheckId = checkId => {
    return chess.value.filter(v => v.species.split('|').includes(checkId) || v.class === checkId)
}

/**
 * 获取棋子特质
 * @param speciesStr    特质字符串 带竖线分割的
 * @param clazz         职业id，json里叫 class
 */
const findChessSpecies = (speciesStr, clazz) => {
    const res = tft.findChessSpecies(trait.value, speciesStr, clazz)
    return [
        ...res.species,
        ...res.classes
    ]
}

onMounted(async () => {
    tft.loadData('trait').then(res => trait.value = res)
    tft.loadData('chess').then(res => chess.value = res)
})
</script>

<template>
    <div class="tft-synergy-container">
        <el-affix :offset="65">
            <div class="pagetitle">
                <el-switch
                    v-model="type"
                    style="--el-switch-on-color: #162654; --el-switch-off-color: #FFFF6C"
                    active-text="职业"
                    inactive-text="特质"
                    :active-value="1"
                    :inactive-value="0"/>
            </div>
        </el-affix>
        <el-card
            shadow="always"
            style="max-width: 480px"
            class="card"
            v-for="(v, k) in trait.filter(v => v.type === type)"
            :key="k">
            <template #header>
                <div class="card-header">
                    <svg viewBox="0 0 50 50" class="icon">
                        <polyline points="
                            30,10
                            50,20
                            50,40
                            30,50
                            10,40
                            10,20
                            30,10"
                        style="fill: #162654;" />
                        <image
                            :href="v.picture"
                            x="15"
                            y="15"
                            width="30"
                            height="30"
                        />
                    </svg>
                    <div class="header-right">
                        <div class="name">{{ v.name }}</div>
                        <div class="prefix">{{ v.prefix }}</div>
                    </div>
                </div>
            </template>
            <div class="detail">
                <!-- {{ processDesc2(v.desc2) }} -->
                <div
                    v-for="(vv, kk) in tft.processDesc2(v.desc2).lvs"
                    :key="kk"
                    class="detail-row">
                    <span class="num" :style="getNumStyle(v.numList, kk)">{{ vv.num }}</span>
                    <span class="desc">{{ vv.desc }}</span>
                </div>
                <div class="extra-info">{{ tft.processDesc2(v.desc2).extra }}</div>
            </div>
            <template #footer>
                <div class="chesses">
                    <div
                        v-for="(vv, kk) in findChessesByCheckId(v.checkId)"
                        :key="kk"
                        class="chess-item">
                        <el-popover
                            width="300"
                            popper-class="chess-item-popover"
                            :title="vv.name"
                            placement="bottom-end">
                            <template #default>
                                <div class="traits">
                                    <div
                                        v-for="(v3, k3) in findChessSpecies(vv.species, vv.class)"
                                        :key="k3"
                                        class="trait-item-v3">
                                        <img class="trait-icon-v3" :src="v3.picture" :alt="v3.name">
                                        <span class="trait-name-v3">{{ v3.name }}</span>
                                    </div>
                                </div>
                                <div class="skill">{{ vv.skillDesc }}</div>
                                <el-link class="goto-link" :href="`chess.html#${vv.id}`"> 👉🏻 前往弈子：{{ vv.name }}</el-link>
                            </template>
                            <template #reference>
                                <img :src="vv.picture" :alt="vv.name" class="chess-icon" :style="{ borderColor: tft.priceToColor[vv.price] }">
                            </template>
                        </el-popover>
                    </div>
                </div>
            </template>
        </el-card>
    </div>
</template>

<style lang="scss">
.tft-synergy-container {
    padding-top: 20px;

    .pagetitle {
        width: 100%;
        height: 60px;
        background-color: #fff;
    }
    .card {
        margin-bottom: 20px;

        .card-header {
            display: flex;
            flex-direction: row;
            align-items: center;
            .icon {
                width: 50px;
                height: 50px;
                margin-top: -10px;
                // background-color: #FFFF6C;
            }
            .header-right {
                width: calc(100% - 50px);
                display: flex;
                flex-direction: column;
                justify-content: center;
                margin-left: 20px;
                .name {
                    color: #333;
                }
                .prefix {
                    font-size: small;
                    color: #666;
                }
            }
        }
        .detail {
            .detail-row {
                display: flex;
                flex-direction: row;
                margin-bottom: 5px;

                .num {
                    width: 20px;
                    height: 20px;
                    text-align: center;
                    line-height: 20px;
                    font-size: small;
                }
                .desc {
                    width: calc(100% - 20px);
                    line-height: 20px;
                    margin-left: 10px;
                    font-size: small;
                }
            }
            .extra-info {
                font-size: small;
                color: #666;
                margin-top: 5px;
            }
        }
    }
    .chesses {
        display: flex;
        flex-direction: row;
        align-items: center;

        .chess-item {
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;

            .chess-icon {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                border: solid 2px #fff;
                margin-right: 4px;
            }
        }
    }
}
.chess-item-popover {
    .traits {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;

        .trait-item-v3 {
            display: flex;
            flex-direction: row;
            align-items: center;
            margin-right: 10px;
    
            .trait-icon-v3 {
                width: 10px;
                height: 10px;
                background-color: #1A2651;
            }
            .trait-name-v3 {
                font-size: smaller;
                margin-left: 2px;
            }
        }
    }
    .skill {
        margin-top: 20px;
        font-size: small;
    }
    .goto-link {
        font-size: smaller;
        text-decoration: underline;
        margin-top: 20px;
    }
}
</style>