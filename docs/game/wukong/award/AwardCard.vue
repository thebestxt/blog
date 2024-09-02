<script setup>
const props = defineProps({
    d: {
        type: Object,
        default: () => ({}),
    }
})
</script>

<template>
    <div class="wukong-award-card">
        <div class="left">
            <img :src="props.d.img.split('/').at(-1)" class="cover">
        </div>
        <div class="right">
            <div class="title">{{ props.d.title }}</div>
            <div class="desc">{{ props.d.desc }}</div>
        </div>
    </div>
</template>

<style lang="scss">
.wukong-award-card {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 20px;

    .left {
        width: 20%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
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
    }
}
</style>