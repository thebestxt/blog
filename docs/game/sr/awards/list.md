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

最后更新于：**{{ info.lastUpdateAt }}**

总成就数：**{{ done.length }} / {{ total }}**

数据来源： <a :href="info.dataSource.url" target="_blank">{{ info.dataSource.title }}</a>
:::

:::warning 提示
这个列表创建于 2.2 版本期间，早于 2.2 版本的成就中，「版本号」一项不一定准确。
:::
<SrAwardList />