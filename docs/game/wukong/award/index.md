<script setup>
    import { awards } from './data'
    import AwardCard from './AwardCard.vue'
</script>

# 白金奖杯

<AwardCard v-for="(v, k) in awards" :key="k" :d="v"></AwardCard>