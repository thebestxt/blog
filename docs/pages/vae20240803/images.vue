<script setup>
import { photo } from './data.js'

const othersImage = photo.photos

</script>

<template>
    <div class="vae2024-others-images-container">
        <img
            v-for="(v, k) in othersImage"
            :key="k"
            :src="v"
            class="item">
        </img>
    </div>
</template>