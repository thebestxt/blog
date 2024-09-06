<script setup>
const props = defineProps({
    d: {
        type: Object,
        default: () => ({}),
    }
})

const calcContent = v => {
    let content = v.content
    console.log('v.content', v.content, v.url)
    v.url && v.url.forEach(vv => {
        console.log('vv', vv)
        content = content.replaceAll(vv.title, `<a href="${vv.link}" target="_blank">${vv.title}</a>`)
    })
    return content
}
</script>

<template>
    <div class="wukong-award-card">
        <div class="left">
            <img :src="props.d.img.split('/').at(-1)" class="cover">
        </div>
        <div class="right">
            <div class="title">
                {{ props.d.title }}
                <div class="desc">{{ props.d.desc }}</div>
            </div>
            <div class="content" v-html="calcContent(props.d)"></div>
            <div class="hashs">
                <div class="hash" v-for="(v, k) in props.d.hash" :key="k">
                    <a :href="`#${v.hash}`">{{ v.title }}</a>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.wukong-award-card {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 20px;
    margin-bottom: 20px;

    &:not(:last-child) {
        padding-bottom: 20px;
        border-bottom: solid 1px #eee;
    }

    .left {
        width: 20%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;

        .cover {
            width: 70px;
            height: 70px;
        }
    }

    .right {
        width: 80%;
        height: 100%;
        display: flex;
        flex-direction: column;

        .title {
            font-size: medium;
            font-weight: 700;
            color: #333;
        }
        .desc {
            font-size: small;
            color: #666
        }
        .content {
            @extend .desc;
        }

        .hashs {
            .hash {
                &::before {
                    content: '> ';
                }
                @extend .desc;
            }
        }
    }
}
</style>