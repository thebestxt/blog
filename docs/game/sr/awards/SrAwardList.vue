<script setup>
import cheerio from 'cheerio'
import sha256 from 'js-sha256'
import { ref, watch, onMounted, computed } from 'vue'

import data from './data'
import _done from './done'

import { ElForm, ElFormItem, ElSelect, ElOption, ElInput, ElButton } from 'element-plus'
import 'element-plus/dist/index.css'


const done = ref({})

const getDivInnerHtml = (str) => {
    const $ = cheerio.load(str)
    return $('div > span').html()
}

const getAInnerHtml = (str) => {
    const $ = cheerio.load(str)
    return $('a').html()
}

const calcId = v => {
    const name = getAInnerHtml(v[1])
    if (name === '…') {
        return '…'
    } else {
        var hash = sha256.create()
        hash.update(name)
        return hash.hex()
    }
}

onMounted(() => {
    _done.forEach(v => {
        done.value[v] = true
    })
})

const calcGroupDone = v => {
    return v.achievement.filter(vv => done.value[calcId(vv)]).length
}

const saveStr = computed({
    set(v) {
        if (v && v.length > 0) {
            v.split(',').forEach(vv => {
                done.value[vv] = true
            })
        } else {
            done.value = {}
        }
    },
    get() {
        console.log('done.value:', done.value)
        return Object.keys(done.value).filter(k => {
            return done.value[k] && done.value[k] === true
        }).join(',')
    }
})

const copySaveStr = () => {
    const el = document.getElementById('saveStr')
    el.select()
    document.execCommand('copy')
}
const clearCopyStr = () => {
    saveStr.value = ''
}
const versionOptions = computed(() => {
    const versions = data.reduce((pre, cur) => {
        return [...pre, ...cur.achievement]
    }, []).map(v => {
        const dots = v[5].split('.')
        return `${dots[0]}.${dots[1]}`
    })
    return [...new Set(versions)]
})

const filter = ref({
    version: [],
    title: ''
})

const listAfterFilter = computed(() => {
    return data.map(v => ({
        ...v,
        achievement: v.achievement.filter(v => {
            if (filter.value.title && filter.value.title.length > 0) {
                return getAInnerHtml(v[1]).indexOf(filter.value.title) > -1
            } else {
                return true
            }
        }).filter(v => {
            if (filter.value.version && filter.value.version.length > 0) {
                const dots = v[5].split('.')
                return filter.value.version.includes(`${dots[0]}.${dots[1]}`)
            } else {
                return true
            }
        })
    }))
})

const clearFilter = () => {
    filter.value.version = null
    filter.value.title = ''
}
</script>

<template>
    <div class="sr-award-list">
        <h3>存档</h3>
        <div class="sr-award-save">
            <ElInput type="textarea" v-model="saveStr"></ElInput>
            <div class="btns" style="margin-top: 10px;">
                <ElButton block @click="clearCopyStr">清空</ElButton>
                <ElButton type="primary" block @click="copySaveStr">复制</ElButton>
            </div>
        </div>
        <h3>筛选</h3>
        <ElForm class="sr-award-filter" :data="filter" inline>
            <ElFormItem style="width: 200px;" label="版本">
                <ElSelect v-model="filter.version" placeholder="按版本筛选" clearable>
                    <ElOption
                        v-for="(v, k) in versionOptions"
                        :key="k"
                        :label="v"
                        :value="v"></ElOption>
                </ElSelect>
            </ElFormItem>
            <ElFormItem style="width: 200px;" label="成就名">
                <ElInput v-model="filter.title" clearable placeholder="按成就名筛选"></ElInput>
            </ElFormItem>
            <ElFormItem style="width: 200px;">
                <ElButton type="primary" @click="clearFilter">清空</ElButton>
            </ElFormItem>
        </ElForm>
        <div
            v-for="(v, k) in listAfterFilter"
            :key="k"
            class="award-item">
            <div class="award-title">
                <span class="award-title-text">{{ v.category_name }}</span>
                <span class="award-title-num">（{{ `${calcGroupDone(v)}/${v.achievement.length}`  }}）</span>
            </div>
            <table class="sr-award-table">
                <tr>
                    <th v-show="false">id</th>
                    <th>成就名</th>
                    <!-- <th>可见</th> -->
                    <th>完成条件</th>
                    <th>星琼</th>
                    <th>版本</th>
                    <th>已完成</th>
                </tr>
                <tr
                    v-for="(vv, kk) in v.achievement"
                    :key="kk">
                    <td v-show="false">{{ calcId(vv).substring(0, 9) }}</td>
                    <td v-html="getAInnerHtml(vv[1])"></td>
                    <!-- <td v-html="vv[2]"></td> -->
                    <td v-html="vv[3]"></td>
                    <td>{{ getDivInnerHtml(vv[4]) }}</td>
                    <td>{{ vv[5] }}</td>
                    <td>
                        <input :id="`sr_award_check_${calcId(vv)}`" type="checkbox" v-model="done[calcId(vv)]">
                    </td>
                </tr>
            </table>
        </div>
    </div>
</template>
<style lang="scss">
.sr-award-save {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;

    .save-str {
        border: solid 1px #333;
        padding: 10px 20px;
    }
    .sr-award-save-btn {
        padding: 4px 8px;
        background-color: #4B68C3;
        color: #fff;
        font-size: smaller;
        border-radius: 10px;

        &:active {
            background-color: #42579d;
        }
    }
}
.award-title-text {
    font-weight: 700;
}
.award-title-num {
    font-weight: 400;
}
</style>