<script setup>
import { useData } from 'vitepress'
// import { onBeforeRouteChange } from '../utils/extendVp.ejs'

import { computed, ref, onMounted, inject } from 'vue'
import { ElForm, ElFormItem, ElInput, ElButton, ElIcon, ElMessage, ElMessageBox, ElTag } from 'element-plus'
import { Loading, Comment } from '@element-plus/icons-vue'
import Spark from 'spark-md5'
import apiSign from './apiSign'

const { frontmatter } = useData()
const xtComment = computed(() => {
    return !frontmatter.value.xtComment ? 'normal' : frontmatter.value.xtComment
})

const apiPrefix = 'https://mynbxuanbro.thebestxt.cc'
// const apiPrefix = 'http://127.0.0.1:7001'

const onAfterRouteChange = inject('onAfterRouteChange')

const form = ref({
    name: '',
    email: '',
    ip: '',
    content: ''
})
const formRef = ref(null)

const formRule = ref({
    name: [{
        type: 'string',
        required: true,
        message: '怎么称呼？',
        trigger: 'blur'
    }],
    email: [{
        type: 'string',
        required: true,
        message: '留下 E-mail 吧',
        trigger: 'blur'
    }],
    content: [{
        type: 'string',
        required: true,
        message: '说点什么？',
        trigger: 'blur'
    }]
})

const page = ref(1)
const listLoading = ref(false)
const sendLoading = ref(false)
const nomore = ref(false)
const urlMd5 = ref('')
const list = ref([])

const handleClean = () => {
    form.value.name = ''
    form.value.email = ''
    form.value.ip = ''
    form.value.content = ''
}

const processContent = v => {
    return v.replaceAll("\n", "<br />")
}

const processTime = v => {
    return (new Date(Number(v))).toLocaleString()
}

const getList = () => {
    listLoading.value = true
    const { headers, queryString } = apiSign({
        page: page.value,
        url_md5: urlMd5.value
    })
    console.log('queryString', queryString)
    
    fetch(`${apiPrefix}/blog/comment/get?${queryString}`, { headers }).then(async _res => {
        listLoading.value = false
        const res = await _res.json()
        console.log(res.data)
        if (res.code === 200) {
            list.value = []
            if (res.data.count === 0) {
                nomore.value = true
            } else {
                list.value = res.data.list
                if (res.data.list.length < res.data.limit) {
                    nomore.value = true
                } else {
                    nomore.value = false
                }
            }
        } else {
            ElMessage.error(res.msg)
        }
    })
}

const handleSend = async () => {
    await formRef.value.validate((valid, fields) => {
        if (!valid) {
            return
        }
        
        sendLoading.value = true
        const { headers, originData } = apiSign({
            url_md5: urlMd5.value,
            name: form.value.name,
            email: form.value.email,
            content: form.value.content
        })
        fetch(`${apiPrefix}/blog/comment/send`, {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                ...headers
            },
            body: JSON.stringify(originData)
        }).then(async _res => {
            const res = await _res.json()
            if (res.code === 200) {
                ElMessage.success('发送成功')
                page.value = 1
                getList()
                handleClean()
            } else {
                ElMessageBox(res.msg)
            }
        }).finally(() => {
            sendLoading.value = false
        })
    })
}

const handleNext = () => {
    page.value ++
    getList()
}
const handlePrev = () => {
    page.value --
    getList()
}

const pageInit = () => {
    urlMd5.value = Spark.hash(`${location.host}${location.pathname}`)
    console.log('beforeMd5', location.host, location.pathname)
    console.log('url_hash', urlMd5.value)

    page.value = 1
    getList()
}
onMounted(() => {
    if (xtComment.value === 'none') {
        return
    }
    pageInit()

    onAfterRouteChange((to) => {
        console.log('重新加载！')
        pageInit()
    }, 'comment_area_mounted')
})

</script>
<template>
    <div class="xtcomment-container" :xt-comment="xtComment" v-show="xtComment !== 'none'">
        <div class="title">
            <el-icon color="#147cf3"><Comment /></el-icon>
            评论区
        </div>
        <div class="comments">
            <div
                class="comment-item"
                v-for="(v, k) in list"
                :key="k">
                <div class="user">
                    <div class="name">
                        <span class="name-text">{{ v.name }}</span>
                        <span class="email">{{ v.email }}</span>
                    </div>
                    <div class="time">{{ processTime(v.create_time) }}</div>
                </div>
                <div class="content" v-html="processContent(v.content)"></div>
            </div>
            <div class="comment-item loading" v-show="listLoading">
                <el-icon><Loading /></el-icon>
            </div>
            <el-form-item class="comment-item nomore">
                <el-button size="small" v-show="page > 1" @click="handlePrev">上一页</el-button>
                <el-button size="small" v-show="!nomore" @click="handleNext">下一页</el-button>
                <el-tag style="margin-left: 10px;" size="small" v-show="list.length > 0">第 {{ page }} 页</el-tag>
                <el-tag style="margin-left: 10px;" size="small" v-show="list.length === 0">评论区空空如也</el-tag>
            </el-form-item>
        </div>
        <div class="title">发送评论</div>
        <el-form class="form" label-position="top" ref="formRef" :rules="formRule" :model="form">
            <el-form-item label="名字" prop="name">
                <el-input v-model="form.name" maxlength="20" show-word-limit placeholder="你的名字会显示在评论旁边"></el-input>
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
                <el-input v-model="form.email" maxlength="100" show-word-limit placeholder="你的邮箱会显示在评论旁边"></el-input>
            </el-form-item>
            <el-form-item label="评论内容" prop="content">
                <el-input
                    type="textarea"
                    v-model="form.content"
                    resize="none"
                    :autosize="{ minRows: 5, maxRows: 10 }"
                    :maxlength="140"
                    show-word-limit
                    clearable
                    placeholder="在这里写下你的评论">
                </el-input>
            </el-form-item>
            <el-form-item>
                <span class="tip">由于是非实名评论，所以不提供删除功能。如果你需要删除你发送的评论，或者是其他人的评论对你造成了困扰，请 <a style="color: blue; text-decoration: underline;" href="mailto:xt@thebestxt.cc">发邮件给我</a> 。同时评论区会使用 AI + 人工的方式进行审核，以达到合规要求。</span>
            </el-form-item>
            <el-form-item>
                <el-button @click="handleClean">清空评论</el-button>
                <el-button type="primary" @click="handleSend">发送评论</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<style lang="scss" scoped>
.xtcomment-container {
    .title {
        font-size: xx-large;
        font-weight: 700;
        margin-top: 20px;
        padding-top: 20px;
        display: flex;
        flex-direction: row;
        align-items: center;

        &:first-of-type {
            border-top: solid #efeff5 1px;
        }
    }
    .form {
        margin-top: 20px;

        .tip {
            font-size: smaller;
        }
    }
    .comments {
        display: flex;
        flex-direction: column;
        margin-top: 20px;

        .comment-item {
            display: flex;
            flex-direction: column;
            border-bottom: solid 1px #efeff5;
            padding-bottom: 20px;

            &.nomore {
                margin-top: 20px;
            }

            .user {
                display: flex;
                flex-direction: column;
                .name {
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    .name-text {
                        font-size: medium;
                        font-weight: 700;
                    }
                    .email {
                        font-size: medium;
                        font-weight: 400;
                        margin-left: 10px;
                        &::before {
                            content: '(';
                        }
                        &::after {
                            content: ')';
                        }
                    }
                }
                .time {
                    font-size: small;
                    color: gray;
                }
            }
            .content {
                margin-top: 10px;
                padding-left: 20px;
            }
        }
    }
}
</style>