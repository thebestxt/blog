<script setup>
import { computed } from 'vue'
import { BaseEdge, getSmoothStepPath, Position } from '@vue-flow/core'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  sourceX: {
    type: Number,
    required: true,
  },
  sourceY: {
    type: Number,
    required: true,
  },
  targetX: {
    type: Number,
    required: true,
  },
  targetY: {
    type: Number,
    required: true,
  },
  sourcePosition: {
    type: String,
    default: Position.Bottom,
  },
  targetPosition: {
    type: String,
    default: Position.Top,
  },
  label: {
    type: String,
    default: '',
  },
  markerStart: {
    type: String,
    default: undefined,
  },
  markerEnd: {
    type: String,
    default: undefined,
  },
  interactionWidth: {
    type: Number,
    default: 28,
  },
  data: {
    type: Object,
    default: () => ({}),
  },
})

const route = computed(() => {
  const centerX = props.data?.centerX
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    sourcePosition: props.sourcePosition,
    targetX: props.targetX,
    targetY: props.targetY,
    targetPosition: props.targetPosition,
    centerX,
  })
  if (centerX == null) {
    return { path, labelX, labelY }
  }
  const placed = labelOnLongestSegment(
    props.sourceX,
    props.sourceY,
    props.targetX,
    props.targetY,
    centerX,
  )
  return { path, labelX: placed.x, labelY: placed.y }
})

function labelOnLongestSegment(sourceX, sourceY, targetX, targetY, centerX) {
  const segments = [
    [sourceX, sourceY, centerX, sourceY],
    [centerX, sourceY, centerX, targetY],
    [centerX, targetY, targetX, targetY],
  ]
  let best = segments[0]
  let bestLength = -1
  for (const segment of segments) {
    const length = Math.abs(segment[2] - segment[0]) + Math.abs(segment[3] - segment[1])
    if (length > bestLength) {
      best = segment
      bestLength = length
    }
  }
  return {
    x: (best[0] + best[2]) / 2,
    y: (best[1] + best[3]) / 2,
  }
}
</script>

<template>
  <BaseEdge
    :id="id"
    :path="route.path"
    :label-x="route.labelX"
    :label-y="route.labelY"
    :label="label"
    :marker-start="markerStart"
    :marker-end="markerEnd"
    :interaction-width="interactionWidth"
  />
</template>
