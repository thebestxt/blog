<script setup>
import { Handle, Position } from '@vue-flow/core'

defineProps({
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
</script>

<template>
  <div class="guide-flow-group" :class="{ 'is-outer': data.level === 2 }">
    <Handle
      type="target"
      :position="targetPosition"
      :connectable="false"
    />
    <div v-if="data.title" class="guide-flow-group__title">{{ data.title }}</div>
    <Handle
      type="source"
      :position="sourcePosition"
      :connectable="false"
    />
  </div>
</template>

<style scoped>
.guide-flow-group {
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 45%, var(--vp-c-divider));
  border-radius: 12px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 7%, transparent);
}

.guide-flow-group.is-outer {
  border: 2px dashed color-mix(in srgb, var(--vp-c-brand-1) 70%, var(--vp-c-text-1));
  border-radius: 18px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 4%, transparent);
}

.guide-flow-group__title {
  position: absolute;
  top: 10px;
  left: 16px;
  right: 16px;
  overflow: hidden;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.guide-flow-group.is-outer .guide-flow-group__title {
  top: 16px;
  left: 22px;
  right: 22px;
  font-size: 16px;
  line-height: 1.3;
}

:deep(.vue-flow__handle) {
  width: 8px;
  height: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  pointer-events: none;
}
</style>
