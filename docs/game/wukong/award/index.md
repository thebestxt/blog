---
outline: [2, 3]
---

<script setup>
    import * as data from './data'
    import AwardCard from './AwardCard.vue'
</script>

# 黑神话悟空 白金奖杯 全图鉴

:::tip 提示

本页面内容收集自[游民星空：黑神话悟空攻略专题](https://www.gamersky.com/z/bmwukong/handbook/)，使用 AI 和人工的方式整理制作。

不排除 AI 犯傻我又没看见的情况。
:::

## 白金奖杯 {{ data.awards.length }}

<AwardCard v-for="(v, k) in data.awards" :key="k" :d="v"></AwardCard>

## 青蛙 {{ data.frogs.length }}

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

## 四渎龙王 {{ data.loongs.length }}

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

## 葫芦仙人 {{ data.calabashs.length }}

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

## 马哥 {{ data.horse.length }}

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

## 六根 {{ data.roots.length }}

<table>
    <tr>
        <th>名称</th>
    </tr>
    <tr v-for="(v, k) in data.roots" :key="k">
        <td>{{ v }}</td>
    </tr>
</table>

## 影神图 {{ data.namebook.small.length + data.namebook.boss.length + data.namebook.king.length + data.namebook.character.length }}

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

## 法术 {{ data.magics.length }}

### {{ data.magics[0].label }} {{ data.magics[0].values.length }}

<p v-for="(v, k) in data.magics[0].values" :key="k">{{ v }}</p>

### {{ data.magics[1].label }} {{ data.magics[1].values.length }}

<p v-for="(v, k) in data.magics[1].values" :key="k">{{ v }}</p>

### {{ data.magics[2].label }} {{ data.magics[2].values.length }}

<p v-for="(v, k) in data.magics[2].values" :key="k">{{ v }}</p>

## 大圣套装 {{ data.kingSuit.length }}

<table>
    <tr>
        <th>名称</th>
        <th>获取方式</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.kingSuit" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.from }}</td>
        <td><a :href="v.link" target="_blank">攻略链接</a></td>
    </tr>
</table>

## 珍玩 {{ data.rubys.length }}

<table>
    <tr>
        <th>名称</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.rubys" :key="k">
        <td>{{ v.name }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>

## 金丹 {{ data.goldMedicines.length }}

<table>
    <tr>
        <th>名称</th>
        <!-- <th>获取方式</th> -->
        <!-- <th>效果</th> -->
    </tr>   
    <tr v-for="(v, k) in data.goldMedicines" :key="k">
        <td>{{ v.name }}</td>
        <!-- <td>{{ v.from }}</td> -->
        <!-- <td>{{ v.effect }}</td> -->
    </tr>
</table>

## 武器 {{ data.weapons.length }}

<table>
    <tr>
        <th>名称</th>
        <th>品级</th>
        <!-- <th>获取方式</th> -->
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.weapons" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.level }}</td>
        <!-- <td>{{ v.from }}</td> -->
        <td><a :href="v.link" target="_blank">攻略链接</a></td>
    </tr>
</table>

## 防具 {{ data.armors.length }}

<table>
    <tr>
        <th>名称</th>
        <th>部位</th>
        <!-- <th>获取方式</th> -->
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.armors" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.part }}</td>
        <!-- <td>{{ v.from }}</td> -->
        <td><a :href="v.link" target="_blank">攻略链接</a></td>
    </tr>
</table>

## 变化 {{ data.changes.length }}

<table>
    <tr>
        <th>名称</th>
        <th>描述</th>
    </tr>
    <tr v-for="(v, k) in data.changes" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.desc }}</td>
    </tr>
</table>    

## 精魄 {{ data.spirits.length }}

<table>
    <tr>
        <th>名称</th>
        <th>品级</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.spirits" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.level }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>    

## 葫芦 {{ data.gourds.length }}

<table>
    <tr>
        <th>名称</th>
        <th>品级</th>
        <th>效果</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.gourds" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.level }}</td>
        <td>{{ v.effect }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>

## 酒品 {{ data.wines.length }}

<table>
    <tr>
        <th>名称</th>
        <th>品级</th>
        <th>效果</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.wines" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.level }}</td>
        <td>{{ v.effect }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>

## 泡酒物 {{ data.wineIngredients.length }}

<table>
    <tr>
        <th>名称</th>
        <th>品级</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.wineIngredients" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.level }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>

## 丹方 {{ data.medicineDesigns.length }}

<table>
    <tr>
        <th>名称</th>
        <th>描述</th>
    </tr>
    <tr v-for="(v, k) in data.medicineDesigns" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.desc }}</td>
    </tr>
</table>

## 种子 {{ data.seeds.length }}

<table>
    <tr>
        <th>名称</th>
        <!-- <th>获取方式</th> -->
    </tr>
    <tr v-for="(v, k) in data.seeds" :key="k">
        <td>{{ v.name }}</td>
        <!-- <td>{{ v.from }}</td> -->
    </tr>
</table>

## 药材 {{ data.medicines.length }}

<table>
    <tr>
        <th>名称</th>
        <th>描述</th>
    </tr>
    <tr v-for="(v, k) in data.medicines" :key="k">
        <td>{{ v.name }}</td>
        <td>{{ v.desc }}</td>
    </tr>
</table>


## 蒲团 {{ data.seats.length }}

<table>
    <tr>
        <th>名称</th>
        <th>攻略链接</th>
    </tr>
    <tr v-for="(v, k) in data.seats" :key="k">
        <td>{{ v.title }}</td>
        <td><a :href="v.link" target="_blank">攻略链接</a></td>
    </tr>
</table>
