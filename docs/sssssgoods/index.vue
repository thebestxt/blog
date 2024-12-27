<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElForm, ElFormItem, ElButton, ElCard, ElTag, ElAffix, ElDialog } from 'element-plus';
import my_data from './data.js'
import ergou_data from '../ssssssergou_goods/ergou_data.js'

let data = ref([])
let imageDomainTemplate = ''

const showSearch = ref(false)
const search = ref({
    ip: [],
    type: [],
    character: []
})
const ipOptins = computed(() => [...new Set(data.value.map(v => v.ip))])
const typeOptions = computed(() => [...new Set(data.value.map(v => v.type))])
const characterOptions = computed(() => [...new Set(data.value.reduce((pre, cur) => [...cur.character, ...pre], []))])

const list = computed(() => {
    let res = [...data.value]
    if (search.value.ip && search.value.ip.length > 0) {
        res = res.filter(v => search.value.ip.includes(v.ip))
    }
    if (search.value.type && search.value.type.length > 0) {
        res = res.filter(v => search.value.type.includes(v.type))
    }
    if (search.value.character && search.value.character.length > 0) {
        res = res.filter(v => v.character.some(vv => search.value.character.includes(vv)))
    }
    return res.map(v => ({...v, img: v.img.map(vv => imageDomainTemplate.replaceAll('{url}', vv))}))
})

const tagToogle = (v, stack) => {
    const findIndex = stack.findIndex(vv => vv === v)
    if (findIndex > -1) {
        stack.splice(findIndex, 1)
    } else {
        stack.push(v)
    }
}
const handleImageClick = (vv) => {
    window.open(vv)
}
const handleReset = () => {
    search.value.ip = []
    search.value.type = []
    search.value.character = []
}
onMounted(() => {
    const url = location.href
    
    if (url.indexOf('ergou_goods') > -1) {
        data.value = ergou_data
        imageDomainTemplate = 'https://image-space.thebestxt.cc/website/goods_ergou/compress-{url}'
    } else {
        data.value = my_data
        imageDomainTemplate = 'https://image-space.thebestxt.cc/website/goods/compress-{url}'
    }
})
</script>

<template>
    <div class="goods-container" style="margin-top: 50px;">
        <ElAffix :offset="80">
            <ElButton style="margin: 0 0 20px 20px;" type="primary" block @click="() => showSearch = true">按 IP、类型、角色等搜索</ElButton>
        </ElAffix>
        <ElDialog title="按 IP、类型、角色等搜索" width="80%" v-model="showSearch">
            <ElForm inline>
                <ElFormItem label="ip">
                    <ElTag style="margin-right: 10px; margin-bottom: 10px;" :effect="search.ip.includes(v) ? 'dark' : 'plain'" v-for="(v, k) in ipOptins" :key="k" @click="tagToogle(v, search.ip)">{{ v }}</ElTag>
                </ElFormItem>
                <ElFormItem label="类型">
                    <ElTag style="margin-right: 10px; margin-bottom: 10px;" :effect="search.type.includes(v) ? 'dark' : 'plain'" v-for="(v, k) in typeOptions" :key="k" @click="tagToogle(v, search.type)">{{ v }}</ElTag>
                </ElFormItem>
                <ElFormItem label="角色">
                    <ElTag style="margin-right: 10px; margin-bottom: 10px;" :effect="search.character.includes(v) ? 'dark' : 'plain'" v-for="(v, k) in characterOptions" :key="k" @click="tagToogle(v, search.character)">{{ v }}</ElTag>
                </ElFormItem>
                <ElFormItem>
                    <ElButton type="primary" @click="handleReset">重置搜索</ElButton>
                </ElFormItem>
            </ElForm>
        </ElDialog>
        <div class="goods-list">
            <ElCard class="goods-card" v-for="(v, k) in list" :key="k">
                <template #header>{{ v.ip }} {{ v.brand }} {{ v.type }} {{ v.character.join(' ') }} {{ v.title }}</template>
                <img
                    v-for="(vv, kk) in v.img"
                    :key="kk"
                    :src="vv"
                    style="width: 100%; margin-bottom: 10px;"
                    @click="handleImageClick(vv)"
                />
            </ElCard>
        </div>
    </div>
</template>
<style lang="scss">
.el-dialog__title {
    font-family: '';
}
.goods-container {
    display: flex;
    flex-direction: column;
    .goods-list {
        margin-left: 20px;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;

        .goods-card {
            max-width: 240px;
            margin: 0 20px 20px 0;
        }

        @media (max-width: 768px) {
            .goods-card {
                max-width: calc(100% - 40px);
                margin: 0 20px 20px 0;
            }
        }
    }
}
</style>