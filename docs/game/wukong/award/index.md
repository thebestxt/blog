---
outline: [2, 3]
---

<script setup>
    import * as data from './data'
    import AwardCard from './AwardCard.vue'
</script>

# 白金奖杯

<AwardCard v-for="(v, k) in data.awards" :key="k" :d="v"></AwardCard>

## 青蛙

<table>
    <tr>
        <th>章节</th>
        <th>名称</th>
    </tr>
    <tr v-for="(v, k) in data.frogs" :key="k">
        <td>{{ `第${k - 0 + 1}章` }}</td>
        <td><a :href="v.url" target="_blank">{{ v.name }}</a></td>
    </tr>
</table>

## 四渎龙王

<table>
    <tr>
        <th>名称</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.loongs" :key="k">
        <td><a :href="v.url" target="_blank">{{ v.name }}</a></td>
        <td>
            <a :href="v.url" target="_blank">攻略链接</a>
        </td>
    </tr>
</table>

## 葫芦仙人

<table>
    <tr>
        <th>章节</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.calabashs" :key="k">
        <td>{{ `第${k - 0 + 1}章` }}</td>
        <td><a :href="v" target="_blank">攻略链接</a></td>
    </tr>
</table>

## 马哥

<table>
    <tr>
        <th>章节</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.horse" :key="k">
        <td>{{ `第${k - 0 + 1}章` }}</td>
        <td><a :href="v" target="_blank">攻略链接</a></td>
    </tr>
</table>

## 六根

<table>
    <tr>
        <th>名称</th>
    </tr>
    <tr v-for="(v, k) in data.roots" :key="k">
        <td>{{ v }}</td>
    </tr>
</table>

## 影神图

### 小妖 {{ data.namebook.small.length }}

<table>
    <tr>
        <th>名称</th>
        <th>章节</th>
    </tr>
    <tr v-for="(v, k) in data.namebook.small" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.from }}</td>
    </tr>
</table>

### 头目 {{ data.namebook.boss.length }}

<table>
    <tr>
        <th>名称</th>
        <th>章节</th>
    </tr>
    <tr v-for="(v, k) in data.namebook.boss" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.from }}</td>
    </tr>
</table>

### 妖王 {{ data.namebook.king.length }}

<table>
    <tr>
        <th>名称</th>
        <th>章节</th>
    </tr>
    <tr v-for="(v, k) in data.namebook.king" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.from }}</td>
    </tr>
</table>

### 人物 {{ data.namebook.character.length }}

<table>
    <tr>
        <th>名称</th>
        <th>章节</th>
    </tr>
    <tr v-for="(v, k) in data.namebook.character" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.from }}</td>
    </tr>
</table>

## 法宝 {{ data.magicWeapon.length }}

<table>
    <tr>
        <th>名字</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.magicWeapon" :key="k">
        <td>{{ v.name }}</td>
        <td><a :href="v.link" target="_blank">攻略链接</a></td>
    </tr>
</table>