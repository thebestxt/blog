<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTft } from '../scripts/useTft'
import { ElCard, ElAffix, ElSelect, ElOption, ElForm, ElFormItem, ElTag, ElPopover, ElButton, ElLink } from 'element-plus'

const tft = useTft()
const equip = ref([])
const search = ref({
    type: '',
    synthesis1: '',
    synthesis2: ''
})

const typeOptions = computed(() => {
    return equip.value.reduce((pre, cur) => {
        pre.includes(cur.type) ? '' : pre.push(cur.type)
        return pre
    }, [])
})

const baseEquipOptions = computed(() => {
    return equip.value.reduce((pre, cur) => {
        if (cur.type === '基础装备' && !pre.map(v => v.id).includes(cur.id)) {
            pre.push(cur)
        }
        return pre
    }, [])
})

const findEquipById = id => {
    const find = equip.value.find(v => v.id === id)
    return find ? find : {}
}

const list = ref([])
const getList = () => {
    console.log(search.value);
    
    let _list = JSON.parse(JSON.stringify(equip.value))
    if (search.value.type) {
        _list = _list.filter(v => v.type === search.value.type)
    }
    if (search.value.synthesis1) {
        _list = _list.filter(v => v.synthesis1 === search.value.synthesis1 || v.synthesis2 === search.value.synthesis1)
    }
    if (search.value.synthesis2) {
        _list = _list.filter(v => v.synthesis1 === search.value.synthesis2 || v.synthesis2 === search.value.synthesis2)
    }
    if (search.value.type) {
        _list = _list.filter(v => v.type === search.value.type)
    }

    list.value = _list
}


onMounted(async () => {
    tft.loadData('equip').then(res => {
        equip.value = res
        getList()
    })
})

</script>
<template>
    <div class="tft-equip-container">
         <el-form inline>
            <el-form-item label="合成素材1">
                <el-select v-model="search.synthesis1" style="width: 150px;" clearable>
                    <el-option
                        v-for="(v, k) in baseEquipOptions"
                        :value="v.id"
                        :label="v.name">
                        <div class="option-with-pic">
                            <img class="pic" :src="v.picture" :alt="v.name" />
                            <span class="text">{{ v.name }}</span>
                        </div>
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="合成素材2">
                <el-select v-model="search.synthesis2" style="width: 150px;" clearable>
                    <el-option
                        v-for="(v, k) in baseEquipOptions"
                        :value="v.id"
                        :label="v.name">
                        <div class="option-with-pic">
                            <img class="pic" :src="v.picture" :alt="v.name" />
                            <span class="text">{{ v.name }}</span>
                        </div>
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="装备类型">
                <el-select v-model="search.type" style="width: 150px;" clearable>
                    <el-option
                        v-for="(v, k) in typeOptions"
                        :value="v"
                        :label="v">
                        {{ v }}
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="getList">搜索</el-button>
            </el-form-item>
         </el-form>
         <div class="list">
            <el-card
                shadow="always"
                class="card"
                footer-class="card-footer"
                v-for="(v, k) in list"
                :key="k">
                <template #header>
                    <div class="card-header">
                        <img :src="v.picture" :alt="v.name" class="icon">
                        <div class="name">{{ v.name }}</div>
                    </div>
                </template>
                <div class="detail">
                    <div class="base-desc">{{ v.basicDesc }}</div>
                    <div class="desc">【{{ v.type }}】</div>
                    <div
                        v-for="(vv, kk) in tft.processEquipDesc(v.desc)"
                        class="desc">
                        {{ vv }}
                    </div>
                </div>
                <template v-if="v.type === '成型装备'" #footer>
                    <div class="base-equips">
                        <el-popover
                            width="300"
                            popper-class="base-equip-item-popover"
                            :title="findEquipById(v.synthesis1).name"
                            placement="bottom-end">
                            <template #default>
                                <div class="detail">
                                    <div class="base-desc">{{ findEquipById(v.synthesis1).basicDesc }}</div>
                                    <div
                                        v-for="(vv, kk) in tft.processEquipDesc(findEquipById(v.synthesis1).desc)"
                                        class="desc">
                                        {{ vv }}
                                    </div>
                                </div>
                            </template>
                            <template #reference>
                                <img :src="findEquipById(v.synthesis1).picture" :alt="findEquipById(v.synthesis1).name" class="equip-icon">
                            </template>
                        </el-popover>
                        <span style="margin: 0 10px;">+</span>
                        <el-popover
                            width="300"
                            popper-class="base-equip-item-popover"
                            :title="findEquipById(v.synthesis2).name"
                            placement="bottom-end">
                            <template #default>
                                <div class="detail">
                                    <div class="base-desc">{{ findEquipById(v.synthesis2).basicDesc }}</div>
                                    <div
                                        v-for="(vv, kk) in tft.processEquipDesc(findEquipById(v.synthesis2).desc)"
                                        class="desc">
                                        {{ vv }}
                                    </div>
                                </div>
                            </template>
                            <template #reference>
                                <img :src="findEquipById(v.synthesis2).picture" :alt="findEquipById(v.synthesis2).name" class="equip-icon">
                            </template>
                        </el-popover>
                    </div>
                </template>
            </el-card>
         </div>
    </div>
</template>
<style lang="scss">
.option-with-pic {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;

    .pic {
        width: 30px;
        border-radius: 5px;
    }
    .text {
        font-size: small;
        margin-left: 10px;
    }
}
.list {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;

    .card {
        width: 300px;
        margin-right: 20px;
        margin-bottom: 20px;
        .card-header {
            display: flex;
            flex-direction: row;
            align-items: center;
        
            .icon {
                width: 40px;
                height: 40px;
                border-radius: 10px;
            }
            .name {
                margin-left: 10px;
                color: #333;
            }
        }
        .detail {
            min-height: 200px;
            .base-desc {
                color: #333;
                margin-bottom: 10px;
            }
            .desc {
                font-size: small;
                color: #666;
                margin-bottom: 5px;
            }
        }
        .el-card__footer {
            // height: 66px;
        }
        .base-equips {
            display: flex;
            flex-direction: row;
            align-items: center;
            .equip-icon {
                width: 40px;
                height: 40px;
                border-radius: 10px;
            }
        }
    }
}
</style>