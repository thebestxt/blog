<script setup>
import { ref } from 'vue'
const commonAfterfix = '?from=thebestxt.cc'
const friends = ref([
    { title: 'GooseForum', url: 'https://gooseforum.online/'} ,
    { title: 'SickGirl_病女', url: 'https://sickgirl.xyz/'} ,
    { title: '尘の个人博客', url: 'https://blog.mcxiaochen.top/link/'} ,
    { title: 'AW - Creative Developer Freelance - France', url: 'https://wodniack.dev/'} ,
    { title: '0xJacky', url: 'https://jackyu.cn/' },
    // { title: '狗袋', url: 'https://zwx.info/' },
    { title: 'Patrick Jun\'s Blog', url: 'https://www.zzboy.cn/' },
    { title: 'Sliver', url: 'https://blog.iret.xyz/' },
    { title: '茶壶', url: 'https://www.cnblogs.com/teapotpot/' },
    { title: 'Hermit小新', url: 'https://blog.csdn.net/j326214730' },
    { title: 'jadger', url: 'https://deimo.github.io/' },
    { title: '土豆不好吃：Remember me', url: 'https://dmesg.app/about-me/' },
    { title: '翁天信：爱好旅行、摄影、设计、和编程的自学者', url: 'https://www.dandyweng.com/' },
    { title: '亚赛：喜欢用编程和设计去创造优雅并美观的可视化作品的数据可视化设计师', url: 'https://wangyasai.github.io/' },
])
const handleItemClick = v => {
    window.open(v.url + commonAfterfix)
}
</script>

<template>
    <div class="friends-container">
        <div
            v-for="(v, k) in friends"
            :key="k"
            @click="handleItemClick(v)"
            class="friend-item">
            <div class="thumb">
                <img class="thumb-img" :src="'https://image.thum.io/get/width/400/' + v.url" :alt="v.url">
            </div>
            <div class="title">{{ v.title }}</div>
        </div>
    </div>
</template>

<style lang="scss">
.friends-container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;

    .friend-item {
        width: calc(200px - 20px);
        padding: 0 5px;
        margin: 20px 0;
        display: flex;
        flex-direction: column;
        align-items: center;

        .title {
            font-size: small;
        }

        &:hover {
            cursor: pointer;
            .title {
                text-decoration: underline;
            }
        }
    }
}
</style>