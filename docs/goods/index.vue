<script setup>
import { ref, computed } from 'vue'
import { ElForm, ElFormItem, ElSelect, ElOption, ElButton, ElCard } from 'element-plus';
import data from './data.js'

const search = ref({
    ip: [],
    type: [],
    chararter: []
})
const ipOptins = computed(() => [...new Set(data.map(v => v.ip))])
const typeOptions = computed(() => [...new Set(data.map(v => v.type))])
const chararterOptions = computed(() => [...new Set(data.reduce((pre, cur) => [...cur.chararter, ...pre], []))])
const imageDomainTemplate = 'https://image-space.thebestxt.cc/website/goods/{url}-super_compress'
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

const handleReset = () => {
    search.value.ip = []
    search.value.type = []
    search.value.chararter = []
}
</script>

<template>
    <div class="goods-container" style="margin-top: 50px;">
        <div class="search-row">
            <ElForm inline>
                <ElFormItem label="ip">
                    <ElSelect style="min-width: 100px;" v-model="search.ip" clearable placeholder="点击选择" multiple>
                        <ElOption v-for="(v, k) in ipOptins" :key="k" :label="v" :value="v"></ElOption>
                    </ElSelect>
                </ElFormItem>
                <ElFormItem label="类型">
                    <ElSelect style="min-width: 100px;" v-model="search.type" clearable placeholder="点击选择" multiple>
                        <ElOption v-for="(v, k) in typeOptions" :key="k" :label="v" :value="v"></ElOption>
                    </ElSelect>
                </ElFormItem>
                <ElFormItem label="角色">
                    <ElSelect style="min-width: 100px;" v-model="search.chararter" clearable placeholder="点击选择" multiple>
                        <ElOption v-for="(v, k) in chararterOptions" :key="k" :label="v" :value="v"></ElOption>
                    </ElSelect>
                </ElFormItem>
                <ElFormItem>
                    <ElButton type="primary" @click="handleReset">重置搜索</ElButton>
                </ElFormItem>
            </ElForm>
        </div>
        <div class="list">
            <ElCard v-for="(v, k) in list" :key="k" style="max-width: 480px; margin-bottom: 20px;">
                <template #header>{{ v.ip }} {{ v.brand }} {{ v.type }} {{ v.chararter.join(' ') }}</template>
                <img
                    v-for="(vv, kk) in v.img"
                    :key="kk"
                    :src="vv"
                    style="width: 100%"
                />
            </ElCard>
        </div>
    </div>
</template>