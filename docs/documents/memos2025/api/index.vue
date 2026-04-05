<!-- <script src="https://image-space.thebestxt.cc/website/js/redoc.standalone.js"></script> -->
<script setup>
import { ref, onMounted } from 'vue'
let RedocContainer = ref(null) 

// import {  } from "@oognuyh/redoc-vue3"

const redocOptions = ref({
    hideDownloadButton: true
})

onMounted(() => {
    import('@oognuyh/redoc-vue3').then((module) => {
        console.log('module:', module)
        
        RedocContainer.value = module.RedocContainer
    })
})
</script>
<template>
    <!-- https://image-space.thebestxt.cc/website/js/apiv1activity_serviceproto.yaml -->
    <template v-if="RedocContainer !== null">
        <RedocContainer
            class="memo-api-redoc-container"
            :spec-or-spec-url="'/memos/apiv1activity_serviceproto.yaml'"
            :options="redocOptions"
        />
    </template>
</template>
