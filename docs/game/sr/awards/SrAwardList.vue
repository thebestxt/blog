<script setup>
import cheerio from 'cheerio'
import sha256 from 'js-sha256'
import { ref, watch, onMounted, computed } from 'vue'

import data from './data'
import _done from './done'
import chooseOne from './chooseOne'
import bugs from './bugs'

import { ElForm, ElFormItem, ElSelect, ElOption, ElInput, ElButton, ElCheckbox, ElTooltip, ElTag } from 'element-plus'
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

const dataWithId = computed(() => {
    return data.map(v => ({
        achievement: v.achievement.map(vv => ({
            ...vv,
            id: calcId(vv)
        }))
    })).reduce((pre, cur) => {
        return [...pre, ...cur.achievement]
    }, [])
})

const listAfterFilter = computed(() => {
    return data.map(v => ({
        ...v,
        achievement: v.achievement.filter(vv => {
            if (filter.value.title && filter.value.title.length > 0) {
                return getAInnerHtml(vv[1]).indexOf(filter.value.title) > -1
            } else {
                return true
            }
        }).filter(vv => {
            if (filter.value.version && filter.value.version.length > 0) {
                const dots = vv[5].split('.')
                return filter.value.version.includes(`${dots[0]}.${dots[1]}`)
            } else {
                return true
            }
        }).map(vv => {
            const id = calcId(vv)
            if (chooseOne.flat().includes(id)) {
                const findGroup = chooseOne.find(vvv => vvv.includes(id)).map(vvv => {
                    const findItem = dataWithId.value.find(vvvv => vvvv.id == vvv)
                    if (findItem && getAInnerHtml(findItem[1])) {
                        return {
                            id: vvv,
                            name: getAInnerHtml(findItem[1])
                        }
                    } else {
                        return null
                    }
                })

                vv.chooseOne = findGroup
            }
            if (bugs.includes(id)) {
                vv.isBug = true
            }
            return vv
        })
    }))
})

const clearFilter = () => {
    filter.value.version = null
    filter.value.title = ''
}

const showId = ref(false)

const handleScrollToCategory = id => {
    console.log('要跳了', id);
    const element = document.getElementById(id)

    window.scrollTo({  
        top: element.getBoundingClientRect().top + window.pageYOffset - document.documentElement.clientTop - 70,  
        behavior: 'smooth'
    })
}

const handleJumpRow = id => {
    // handleScrollToCategory(`award_${id}`)
    const dom = document.getElementById(`award_${id}`)
    const oriBgColor = dom.style.backgroundColor
    dom.style.backgroundColor = '#FFFE35'
    setTimeout(() => {
        dom.style.backgroundColor = oriBgColor
    }, 500);
}

</script>

<template>
    <div class="sr-award-list">
        <h3>存档</h3>
        <!-- <div class="sr-award-tip">本站支持通过 TheBestXT.cc 用户中心登录</div> -->
        <div class="sr-award-save">
            <!-- <div>
                <ElTag>当前登录用户：</ElTag>
            </div> -->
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
            <ElTooltip content="调试用">
                <ElFormItem style="width: 100px;" label="显示ID">
                    <ElCheckbox v-model="showId"></ElCheckbox>
                </ElFormItem>
            </ElTooltip>
            <ElFormItem style="width: 200px;">
                <ElButton type="primary" @click="clearFilter">清空</ElButton>
            </ElFormItem>
        </ElForm>
        <div
            v-for="(v, k) in listAfterFilter"
            :key="k"
            class="award-item">
            <div class="award-title" :id="v.category_name">
                <span class="award-title-text">{{ v.category_name }}</span>
                <span class="award-title-num">（{{ `${calcGroupDone(v)}/${v.achievement.length}`  }}）</span>
            </div>
            <table class="sr-award-table">
                <tr>
                    <!-- <th v-show="false" style="width: 10px;">id</th> -->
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
                    <!-- <td v-show="false" style="width: 10px;">{{ calcId(vv) }}</td> -->
                    <td v-html="getAInnerHtml(vv[1])" class="award-name" :id="`award_${calcId(vv)}`"></td>
                    <!-- <td v-html="vv[2]"></td> -->
                    <td>
                        <div v-html="vv[3]"></div>
                        <div v-if="showId">{{ calcId(vv) }}</div>
                        <span class="choose-one-text" v-if="vv.chooseOne">
                            <span
                                v-for="(vvv, kkk) in vv.chooseOne"
                                :key="kkk"
                                class="choose-one-tag"
                                @click="handleJumpRow(vvv.id)">{{ vvv.name }}</span>
                            {{ vv.chooseOne.length }}选1
                        </span>
                        <span class="sr-award-is-bug" v-if="vv.isBug">这个成就有 Bug</span>
                    </td>
                    <td>{{ getDivInnerHtml(vv[4]) }}</td>
                    <td>{{ vv[5] }}</td>
                    <td>
                        <ElTooltip :content="vv.isBug ? '这个成就有 Bug 无法完成' : (vv.chooseOne ? '因为涉及成就多选一而无法再完成' : '')" :disabled="!vv.chooseOne && !vv.isBug">
                            <input :id="`sr_award_check_${calcId(vv)}`" type="checkbox" v-model="done[calcId(vv)]" :disabled="vv.chooseOne || vv.isBug">
                        </ElTooltip>
                    </td>
                </tr>
            </table>
        </div>
        <div class="sr-award-outline">
            <div
                v-for="(v, k) in listAfterFilter"
                class="award-outline-item"
                @click="handleScrollToCategory(v.category_name)">
                {{ v.category_name }}
            </div>
        </div>
    </div>
</template>
<style lang="scss">
.sr-award-tip {
    color: gray;
    font-size: smaller;
    margin: 5px 0;
}
.sr-award-outline {
    position: fixed;
    right: 21%;
    top: 15%;
    padding-left: 30px;
    border-left: solid 1px lightgray;
    z-index: 9999;

    .award-outline-item {
        font-size: small;

        &:hover {
            text-decoration: underline;
            cursor: pointer;
        }
    }

    @media (max-width: 768px) {
        display: block;
        right: 0;
        position: relative
    }
}

.choose-one-text {
    font-size: small;
    color: #878FA8;

    .choose-one-tag {
        padding: 2px 5px;
        word-break: keep-all;
        border-radius: 3px;
        text-decoration: underline;
        cursor: pointer;
    }
}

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

.award-name {
    transition: all 0.5s linear;
}
.VPDoc.has-aside .content-container {
    max-width: 10000px !important;
}
.sr-award-is-bug {
    font-size: small;
    color: #878FA8;
}
</style>