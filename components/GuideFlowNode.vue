<script setup>
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { loadedShotIds } from './guideFlowShots.js'

const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  data: {
    type: Object,
    default: () => ({}),
  },
  sourcePosition: {
    type: String,
    default: Position.Bottom,
  },
  targetPosition: {
    type: String,
    default: Position.Top,
  },
})

const showShot = computed(() => Boolean(loadedShotIds[props.id]))
</script>

<template>
  <div class="guide-flow-node">
    <Handle
      type="target"
      :position="targetPosition"
      :connectable="false"
    />
    <div class="guide-flow-node__shot">
      <img
        v-if="showShot && data.screenshot"
        :src="data.screenshot"
        :alt="data.title"
        decoding="async"
      >
    </div>
    <div class="guide-flow-node__meta">
      <div class="guide-flow-node__title">{{ data.title }}</div>
      <div v-if="data.summary" class="guide-flow-node__summary">{{ data.summary }}</div>
    </div>
    <Handle
      type="source"
      :position="sourcePosition"
      :connectable="false"
    />
  </div>
</template>

<style scoped>
.guide-flow-node {
  width: 240px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  text-align: left;
  cursor: pointer;
}

.guide-flow-node__shot {
  width: 100%;
  height: 135px;
  background: var(--vp-c-bg-soft);
}

.guide-flow-node__shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.guide-flow-node__meta {
  padding: 8px 10px 10px;
}

.guide-flow-node__title {
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}

.guide-flow-node__summary {
  margin-top: 4px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.4;
}

:deep(.vue-flow__handle) {
  width: 8px;
  height: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  pointer-events: none;
}
</style>
