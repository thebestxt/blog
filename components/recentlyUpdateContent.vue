<script setup>
import { computed } from 'vue'
import { data as GitData } from '../components/recentlyUpdateContent.data.js'
import { ElCollapse, ElCollapseItem, ElTag } from 'element-plus'

const list = computed(() => {
    return GitData
        .filter(v => v.msg.indexOf('show') === 0)
        .map(v => ({
            ...v,
            msg: v.msg.replaceAll('show ', ''),
            date: (new Date(v.date)).toLocaleString()
        }))
})
</script>

<template>
    <div class="homepage-recently-content-container">
        <div class="title">
            最近更新内容
        </div>
        <el-collapse class="list">
            <el-collapse-item
                v-for="(v, k) in list"
                :key="k"
                :name="v.commit">
                <template #title>
                    <div class="title">
                        <div class="date">
                            <el-tag type="info">{{ v.commit.substr(0, 8) }}</el-tag>
                            {{ v.date }}
                        </div>
                        <div class="msg">
                            {{ v.msg }}
                        </div>
                    </div>
                </template>
                <div class="content">
                    <div class="sha">{{ v.commit }}</div>
                    <div class="author">
                        <div class="name">{{ v.author.name }}</div>
                        <div class="email">{{ v.author.email }}</div>
                    </div>
                    <div class="files">
                        <div class="title">文档列表</div>
                        <a
                            v-for="(vv, kk) in v.commitFiles"
                            :key="kk"
                            class="file-item"
                            :href="vv.replaceAll('docs', '').replaceAll('.md', '.html')">
                            {{ vv }}
                        </a>
                    </div>
                </div>
            </el-collapse-item>
        </el-collapse>
    </div>
</template>

<style lang="scss" scoped>
.homepage-recently-content-container {
    margin-top: 20px;
    background-color: var(--vp-c-bg-soft);
    padding: 20px;
    border-radius: 12px;

    .title {
        color: var(--vp-c-text-1);
        line-height: 24px;
        font-size: 16px;
        font-weight: 600;
    }

    .list {
        flex-direction: column;
        margin-top: 20px;

        :deep(.el-collapse-item__header) {
            background-color: transparent;
        }
        :deep(.el-collapse-item__wrap) {
            background-color: transparent;
        }
        .title {
            width: 100%;
            display: flex;
            flex-direction: row;
            align-items: center;
            // justify-content: space-between;
            .date {
                font-size: small;
                color: gray;
            }
            .msg {
                margin-left: 20px;
            }
        }
        .content {
            width: 100%;

            .sha {
                &::before {
                    content: 'SHA: ';
                }
            }
            .author {
                display: flex;
                flex-direction: row;
                .name {
                    font-weight: 700;
                    &::before {
                        content: '@';
                    }
                }
                .email {
                    margin-left: 10px;
                    text-decoration: underline;
                    &::before {
                        content: '<';
                    }
                    &::after {
                        content: '>';
                    }
                }
            }
            .files {
                margin-top: 20px;
                display: flex;
                flex-direction: column;
                .title {
                    font-size: medium;
                    margin-bottom: 10px;
                }
                .file-item {
                    margin-bottom: 5px;
                    text-decoration: none;
                    
                    &::before {
                        content: '> ';
                    }
                }
            }
        }
    }
}
</style>