<script setup lang="ts">
import "./index.scss"
import * as data from './data'
import { ref } from 'vue'

const pagePosition = ref<string>(data.position)

const download = () => {
    const a = document.createElement('a')
    a.href = data.downloadUrl
    a.download = data.downloadFileName
    a.click()
}

</script>

<template>
    <div class=me-container>
        <div class="download-url" @click="download">下载：简历.pdf</div>
        <div class=container_inner>
            <div class=namerow>
                <div class=name>
                    <div class=nametext>{{ data.name }}</div>
                    <div class=position>求职意向：{{ pagePosition }}</div>
                </div>
                <!-- <img class="photo" :src="data.photo" /> -->
            </div>

            <div class=profile>
                <div v-for="(v, k) in data.profile" :key="k" class="profile-item">
                    <div class="label">
                        {{ v.title }}
                    </div>
                    <template v-if="v.type === 'url'">
                        <a :href="v.value" target="_blank" class="value url">{{ v.value }}</a>
                    </template>
                    <template v-else-if="v.type === 'email'">
                        <a :href="`mailto:${v.value}`" target="_blank" class="value email"> {{ v.value }} </a>
                    </template>
                    <template v-else>
                        <div class="value">{{ v.value }}</div>
                    </template>
                </div>
            </div>

            <div class="title">
                个人简介
            </div>
            <div class="describe">{{ data.describe }}</div>

            <div class="title">
                教育经历
            </div>
            <div class="describe">{{ data.edu }}</div>

            <div class="title">工作经历</div>
            <div class="works">
                <div v-for="(v, k) in data.works" :key="k" class="work-item">
                    <div class="company">
                        {{ v.companyName }}({{ v.during[0][0] }}.{{ v.during[0][1] }}~{{ v.during[1] == 'today' ? '至今' : `${v.during[1][0]}.${v.during[1][1]}` }})
                    </div>
                    <div class="leave-reason" v-if="v.leaveReason">离职原因：{{ v.leaveReason && v.leaveReason.label }}</div>
                    <div class="position">工作岗位：{{ v.position.label }}</div>
                    <div class="work-content">工作内容：{{ v.content }}</div>
                </div>
            </div>

            <div class="title">项目经历</div>
            <div class="projects">
                <div v-for="(v, k) in data.projects" :key="k" class="project-item">
                    <div class="projectname">
                        {{ v.projectName }}
                    </div>
                    <a v-if="v.urlTitle && v.url" class="projecturl" target='_blank' :href="v.url">{{ v.urlTitle }}</a>
                    <div class="projectdesc">{{ v.describe }}</div>
                    <div class="myrole">{{ v.role }}</div>
                    <div class="skills">
                        <div v-for="(vv, kk) in v.skills" :key="kk" class="skillitem">
                            {{ vv.label }}
                        </div>
                    </div>
                </div>
            </div>

            <div class="title">技能列表</div>
            <div class="skills">
                <div v-for="(v, k) in data.skillList" :key="k" class="skillgroup">
                    <div class="skill_group_title">{{ v.type }}</div>
                    <div class="skill_group_items">
                        <div v-for="(vv, kk) in v.skills" :key="kk" class="skill_group_item">
                            <div v-if="vv.category" class="skill_item_catrgory">{{ vv.category }}</div>
                            <div class="skill_item_name">
                                {{ vv.label }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>