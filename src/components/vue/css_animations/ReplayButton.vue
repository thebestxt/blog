<script setup>
import 'element-plus/dist/index.css';
import { ElButton } from 'element-plus';
import { replay, replay2, reverse, playSwitch } from './functions.js';

const props = defineProps({
  /** replay 的目标元素 id */
  target: { type: String, default: '' },
  /** replay 的动画 class */
  className: { type: String, default: '' },
  /** replay2 / reverse / playSwitch 的 class 列表 */
  classes: { type: Array, default: () => [] },
  /** playSwitch 要切换的 style 属性 */
  prop: { type: String, default: '' },
  /** playSwitch 的两个候选值 */
  values: { type: Array, default: () => [] },
  /** replay | replay2 | reverse | playSwitch */
  mode: { type: String, default: 'replay' },
  label: { type: String, default: '重播' },
});

const run = () => {
  if (props.mode === 'reverse') reverse(props.classes);
  else if (props.mode === 'playSwitch') playSwitch(props.classes, props.prop, props.values);
  else if (props.mode === 'replay2') replay2(props.classes);
  else replay(props.target, props.className);
};
</script>

<template>
  <ElButton size="small" type="primary" class="demo-replay" @click="run">{{ label }}</ElButton>
</template>

<style>
.demo-replay {
  margin: 0.5rem 0 1rem;
}
</style>
