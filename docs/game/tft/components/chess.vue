<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTft } from '../scripts/useTft'
import { ElCard, ElAffix, ElSelect, ElOption, ElForm, ElFormItem, ElTag, ElPopover } from 'element-plus'

const tft = useTft()
const trait = ref([])
const chess = ref([])

const search = ref({
    // 特质
    species: [],
    // 职业
    class: []
})

const filterList = computed(() => {
    let list = chess.value
    console.log('search.value', search.value)
    
    if (search.value.species.length > 0) {
        list = list.filter(v => v.species.split('|').some(vv => search.value.species.includes(vv)))
    }
    if (search.value.class.length > 0) {
        list = list.filter(v => search.value.class.includes(v.species))
    }
    return list
})

const findChessSpecies = (species, classs) => {
    const res = tft.findChessSpecies(trait.value, species, classs)
    return [
        ...res.species.map(v => ({...v, color: '#FFFF83'})),
        ...res.classes.map(v => ({...v, color: '#1A2651'})),
    ]
}
const getNumStyle = (numList, index2) => {
    const colors = tft.numListToColors[numList] || tft.numListToColors.default
    const color = colors[index2]
    return { backgroundColor: color.bg, borderColor: color.border, color: color.color }
}
const loadChessData = () => {
    tft.loadData('chess').then(res => {
        chess.value = tft.mergeChessData(res)
    })
}

onMounted(async () => {
    loadChessData()
    tft.loadData('trait').then(res => trait.value = res)
})
</script>

<template>
    <div class="tft-chess-container">
        <el-affix :offset="65">
            <el-form class="pageTitle">
                <el-form-item label="特质">
                    <el-select class="search-item" v-model="search.species" placeholder="选择特质" multiple clearable>
                        <el-option
                            v-for="(v, k) in trait.filter(v => v.type === 1)"
                            :key="k"
                            :value="v.checkId"
                            :label="v.name">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="职业">
                    <el-select class="search-item" v-model="search.class" placeholder="选择职业" multiple clearable>
                        <el-option
                            v-for="(v, k) in trait.filter(v => v.type === 0)"
                            :key="k"
                            :value="v.checkId"
                            :label="v.name">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-affix>
        
        <el-card
            shadow="always"
            style="max-width: 480px"
            class="card"
            v-for="(v, k) in filterList"
            :key="k">
            <template #header>
                <div class="card-header">
                    <img :src="v.picture" :alt="v.name" class="icon">
                    <div class="header-right">
                        <span class="name">{{ v.name }}</span>
                        <div class="prefix">
                            <el-popover
                                width="300"
                                popper-class="chess-item-popover"
                                v-for="(vv, kk) in findChessSpecies(v.species, v.class)"
                                :key="kk"
                                :title="vv.name"
                                placement="bottom-end">
                                <template #default>
                                    <div class="detail">
                                        <div
                                            v-for="(vvv, kkk) in tft.processDesc2(vv.desc2).lvs"
                                            :key="kkk"
                                            class="detail-row">
                                            <span class="num" :style="getNumStyle(vv.numList, kkk)">{{ vvv.num }}</span>
                                            <span class="desc">{{ vvv.desc }}</span>
                                        </div>
                                        <div class="extra-info">{{ tft.processDesc2(vv.desc2).extra }}</div>
                                    </div>
                                </template>
                                <template #reference>
                                    <div
                                        class="trait-item">
                                        <img class="trait-icon" :src="vv.picture" :alt="vv.name">
                                        <span class="trait-name">{{ vv.name }}</span>
                                    </div>
                                </template>
                            </el-popover>
                        </div>
                    </div>
                </div>
            </template>
            <div class="detail">
               <img class="skill-icon" :src="v.skillIcon" :alt="v.name"></img>
               <div class="skill-right">
                    <div class="skill-name">{{ v.skillName }}</div>
                    <div class="skill-desc">{{ v.skillDesc }}</div>
                    <div class="skill-valuedesc">{{ v.skillValueDesc }}</div>
               </div>
            </div>
        </el-card>
    </div>
</template>

<style lang="scss">
.tft-chess-container {
    padding-top: 20px;

    .pageTitle {
        // width: 100%;
        // height: 60px;
        background-color: #fff;

        .search-item {
            width: 100%;
            margin-right: 20px;
        }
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
                border-radius: 50%;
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
                    display: flex;
                    flex-direction: row;
                    .trait-item {
                        display: flex;
                        flex-direction: row;
                        align-items: center;
                        margin-right: 10px;

                        .trait-icon {
                            width: 20px;
                            height: 20px;
                            background-color: #1A2651;
                        }
                        .trait-name {
                            font-size: smaller;
                            margin-left: 4px;
                        }
                        
                    }
                    // <div class="traits">
                    //     <div
                    //         class="trait-item">
                    //         <img class="trait-icon" :src="vv.picture" :alt="vv.name">
                    //         <span class="trait-name">{{ vv.name }}</span>
                    //     </div>
                    // </div>
                }
            }
        }
        // <div class="detail">
        //        <img class="skill-icon" :src="v.skillIcon" :alt="v.name"></img>
        //        <div class="skill-right">
        //             <div class="skill-name">{{ v.skillName }}</div>
        //             <div class="skill-desc">{{ v.skillDesc }}</div>
        //             <div class="skill-valuedesc">{{ v.skillValueDesc }}</div>
        //        </div>
        //     </div>
        .detail {
            display: flex;
            flex-direction: row;
            .skill-icon {
                width: 70px;
                height: 70px;
            }
            .skill-right {
                width: calc(100% - 70px);
                margin-left: 10px;
                color: #333;

                .skill-name {

                }
                .skill-desc {
                    font-size: small;
                }
                .skill-valuedesc {
                    font-size: small;
                    color: #666;
                }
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
</style>