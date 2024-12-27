<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElTable, ElTableColumn, ElInput, ElSelect, ElOption, ElImage, ElButton } from 'element-plus'

const template = {
    title: '',
    ip: '',
    brand: '',
    type: '',
    character: [],
    img: [],
}
const imageTemplate = ref('https://image-space.thebestxt.cc/website/goods_ergou/compress-{url}')
// const imageTemplate = ref('http://localhost:1234/compress-{url}')

const list = ref([])
const ipOptions = computed(() => {
    return [...new Set(list.value.map(v => v.ip))].map((v, k) => ({label: v, value: v, key: k}))
})
const typeOptions = computed(() => {
    return [...new Set(list.value.map(v => v.type))].map((v, k) => ({label: v, value: v, key: k}))
})
const characterOptions = computed(() => {
    let res = []
    list.value.forEach(v => {
        v.character.forEach(vv => {
            if (res.indexOf(vv) === -1) {
                res.push(vv)
            }
        })
    })
    return [...new Set(res)].map((v, k) => ({key: k, value: v, label: v}))
})

const finallyRes = computed({
    get() {
        return JSON.stringify(list.value)
    },
    set(v) {
        try {
            list.value = JSON.parse(v)
        } catch (e) {
            console.log('暂时不是json');
        }
    }
})
const onAdd = () => {
    list.value.push(JSON.parse(JSON.stringify(template)))
}
const onAddFromPre = () => {
    list.value.push(JSON.parse(JSON.stringify(list.value.at(-1))))
}
onMounted(() => {
    setInterval(() => {
        localStorage.setItem(`goods_save_${new Date().getTime()}`, JSON.stringify(list))
        console.log('已保存 localStorage')
        
    }, 5000)
})
</script>
<template>
    <div class="goods-gen-container">
        <ElInput type="textarea" v-model="finallyRes"></ElInput>
        <ElTable style="width: 100%" :data="list">
            <ElTableColumn label="序号" width="80">
                <template #default="scope">
                    {{ Number(scope.$index) + 1 }}
                </template>
            </ElTableColumn>
            <ElTableColumn label="标题" width="200">
                <template #default="scope">
                    <ElInput v-model="scope.row.title" clearable></ElInput>
                </template>
            </ElTableColumn>
            <ElTableColumn label="IP" width="120">
                <template #default="scope">
                    <el-select
                        v-model="scope.row.ip"
                        filterable
                        allow-create
                        default-first-option
                        :reserve-keyword="false">
                        <el-option
                            v-for="item in ipOptions"
                            :key="item.key"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </template>
            </ElTableColumn>
            <ElTableColumn label="品牌" width="100">
                <template #default="scope">
                    <ElInput v-model="scope.row.brand" clearable></ElInput>
                </template>
            </ElTableColumn>
            <ElTableColumn label="类型" width="100">
                <template #default="scope">
                    <el-select
                        v-model="scope.row.type"
                        filterable
                        allow-create
                        default-first-option
                        :reserve-keyword="false">
                        <el-option
                            v-for="item in typeOptions"
                            :key="item.key"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </template>
            </ElTableColumn>
            <ElTableColumn label="角色" width="300">
                <template #default="scope">
                    <el-select
                        v-model="scope.row.character"
                        multiple
                        filterable
                        allow-create
                        default-first-option
                        :reserve-keyword="false"
                        clearable
                    >
                        <el-option
                            v-for="item in characterOptions"
                            :key="item.key"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </template>
            </ElTableColumn>
            <ElTableColumn label="图片" width="300">
                <template #default="scope">
                    <el-select
                        v-model="scope.row.img"
                        multiple
                        filterable
                        allow-create
                        default-first-option
                        :reserve-keyword="false"
                        clearable
                    >
                        <el-option
                            v-for="(item, index) in scope.row.img"
                            :key="index"
                            :label="item"
                            :value="item"
                        />
                    </el-select>
                    <ElImage
                        style="width: 150px; height: 150px;"
                        v-for="(v, k) in scope.row.img"
                        :key="k"
                        :src="imageTemplate.replaceAll('{url}', v)"
                        mode="fill">
                    </ElImage>
                </template>
            </ElTableColumn>
        </ElTable>

        <ElButton type="primary" @click="onAdd" @keyup.meta.enter="onAdd">添加</ElButton>
        <ElButton type="primary" @click="onAddFromPre" @keyup.meta.enter="onAddFromPre">从上一条添加</ElButton>
    </div>
</template>