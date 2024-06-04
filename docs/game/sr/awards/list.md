<script setup>
    import SrAwardList from './SrAwardList.vue'
    import data from './data'
    import info from './info'
    import done from './done'
    const total = data.reduce((acc, cur) => acc + cur.achievement.length, 0)

</script>

# 全成就列表

:::info 版本信息
当前成就列表版本：**{{ info.version }}**

总成就数：**{{ done.length }} / {{ total }}**
:::
<SrAwardList />