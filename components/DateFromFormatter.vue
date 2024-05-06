<script setup>
import { useData } from 'vitepress'
import { computed } from 'vue'

const props = defineProps({
  format: {
    type: String,
    default: 'Y-m-d'
  }
})

const { frontmatter } = useData()

const displayDate = computed(() => {
  if (!frontmatter.value.date) {
    return ''
  }
  const date = new Date(frontmatter.value.date)
  console.log(date, typeof date, Object.prototype.toString.call(date))
  if (isNaN(date.getTime())) {
    return ''
  }
  return props.format
          .replaceAll('Y', date.getFullYear())
          .replaceAll('m', date.getMonth() - 0 + 1)
          .replaceAll('d', date.getDate())
          .replaceAll('H', date.getHours())
          .replaceAll('i', date.getMinutes())
          .replaceAll('s', date.getSeconds())
})
</script>

<template>
  <div class="page-date" v-if="!!displayDate">{{ displayDate }}</div>
</template>

<style>
.page-date {
  margin: 10px;
  margin-left: 0;
  font-weight: 700;
  font-size: .8em;
  border: solid 1px #efeff5;
  padding: 2px 5px;
  border-radius: 2px;
  display: inline-block;
}
</style>