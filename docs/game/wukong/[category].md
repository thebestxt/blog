<script setup>
import { ref, onMounted } from 'vue'
import { useData } from 'vitepress'
const { params } = useData()

import WukongData from './data/index.js'
const categoryFindTitle = ref('')

onMounted(() => {
    const find = WukongData.categorys.find(v => v.key === params.value.category)
    if (find && find.label) {
        categoryFindTitle.value = find.label
        document.title = find.label
    }
})

import TableView from './TableView.vue'

</script>

# <span style="font-family: 'yunfeng'">{{ categoryFindTitle }}</span>

<TableView :category="$params.category" :data="WukongData[params.category]"></TableView>

<style>
@font-face {
    font-family: 'yunfeng';
    src: url('https://image-space.thebestxt.cc/website/YunFengFeiYunTi-2.ttf') format('truetype'); /* TTF格式 */
    font-weight: 200;
    font-style: normal;
}
</style>