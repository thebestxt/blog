<script setup>
import { ref, computed } from 'vue'
import { ElForm, ElFormItem, ElButton, ElCard, ElTag, ElAffix, ElDialog } from 'element-plus';
import data from './data.js'

const showSearch = ref(false)
const search = ref({
    ip: [],
    type: [],
    chararter: []
})
const ipOptins = computed(() => [...new Set(data.map(v => v.ip))])
const typeOptions = computed(() => [...new Set(data.map(v => v.type))])
const chararterOptions = computed(() => [...new Set(data.reduce((pre, cur) => [...cur.chararter, ...pre], []))])
const imageDomainTemplate = 'https://image-space.thebestxt.cc/website/goods/compress-{url}'
const list = computed(() => {
    let res = [...data]
    if (search.value.ip && search.value.ip.length > 0) {
        res = res.filter(v => search.value.ip.includes(v.ip))
    }
    if (search.value.type && search.value.type.length > 0) {
        res = res.filter(v => search.value.type.includes(v.type))
    }
    if (search.value.chararter && search.value.chararter.length > 0) {
        res = res.filter(v => v.chararter.some(vv => search.value.chararter.includes(vv)))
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
    search.value.chararter = []
}
</script>

<template>
    <div class="goods-container" style="margin-top: 50px;">
        <ElAffix :offset="50">
            <ElButton style="margin: 0 0 20px 0;" type="primary" block @click="() => showSearch = true">按 IP、类型、角色等搜索</ElButton>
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
                    <ElTag style="margin-right: 10px; margin-bottom: 10px;" :effect="search.chararter.includes(v) ? 'dark' : 'plain'" v-for="(v, k) in chararterOptions" :key="k" @click="tagToogle(v, search.chararter)">{{ v }}</ElTag>
                </ElFormItem>
                <ElFormItem>
                    <ElButton type="primary" @click="handleReset">重置搜索</ElButton>
                </ElFormItem>
            </ElForm>
        </ElDialog>
        <div class="list">
            <ElCard v-for="(v, k) in list" :key="k" style="max-width: 480px; margin-bottom: 20px;">
                <template #header>{{ v.ip }} {{ v.brand }} {{ v.type }} {{ v.chararter.join(' ') }}</template>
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
</style>