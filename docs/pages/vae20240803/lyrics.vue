<script setup>
import { photo } from './data.js'
const { lyric } = photo

const formatToHtml = v => {
    return [
        // "「",
        v.replaceAll("\n", "/"),
        // "」"
    ].join("")
}
</script>

<template>
    <div class="vae2024-lyrics-container">
        <div
            v-for="(v, k) in lyric"
            :key="k"
            class="item"
            :id="`lyric-${k}`">
            <div class="up">
                <div class="text" v-html="formatToHtml(v.text)"></div>
                <div class="from">——《{{ v.from }}》</div>
            </div>
            <img :src="v.fileUrl" :alt="v.text">
        </div>
    </div>
</template>

<style lang="scss" scoped>
.vae2024-lyrics-container {
    .item {
        display: flex;
        flex-direction: column;
        margin-bottom: 30px;
        
        .up {
            background-color: #f6c2f9;
            margin: 5px 0;
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 10px 20px;
            width: fit-content;

            .text {
                font-size: small;
            }

            .from {
                font-size: smaller;
                margin-left: 20px;
            }
        }
    }
}
</style>