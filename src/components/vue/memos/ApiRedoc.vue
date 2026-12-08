<script setup>
import { onMounted, ref } from 'vue';

const RedocContainer = ref(null);
const options = { hideDownloadButton: true };

onMounted(async () => {
  // redoc 体积很大，进页面后再加载
  const module = await import('@oognuyh/redoc-vue3');
  RedocContainer.value = module.RedocContainer;
});
</script>

<template>
  <component
    :is="RedocContainer"
    v-if="RedocContainer"
    class="memo-api-redoc-container"
    spec-or-spec-url="/memos/apiv1activity_serviceproto.yaml"
    :options="options"
  />
</template>
