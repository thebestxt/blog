<script setup>
    import { ref, computed, onMounted } from 'vue'
    const env = ref('dev')
    const envMap = {
        dev: {
            text: '开发环境',
            bgColor: '#6398B7'
        },
        test: {
            text: '测试环境',
            bgColor: '#D65745'
        }
    }
    const currEnv = computed(() => {
        const findEnv = envMap[env.value]
        return findEnv ? findEnv : null
    })
    const text = computed(() => {
        return currEnv.value && currEnv.value.text ? currEnv.value.text : ''
    })
    const bgColor = computed(() => {
        return currEnv.value && currEnv.value.bgColor ? currEnv.value.bgColor : ''
    })
    const checkEnv = () => {
        if (location.href.indexOf('localhost') > -1) {
            return 'dev'
        }
        return 'prod'
    }

    onMounted(() => {
        env.value = checkEnv()
    })
</script>

<template>
    <div class="env-flag-container">
        <span :style="{ backgroundColor: bgColor }">{{ text }}</span>
    </div>
</template>

<style lang="scss">
.env-flag-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 150px;
    height: 150px;
    overflow: hidden;
    z-index: 1000;
    span {
        position: fixed;
        display: block;
        width: 200px;
        padding: 10px 0;
        color: #fff;
        text-align: center;
        font-weight: bold;
        transform: rotate(-45deg);
        transform-origin: 0 0;
        top: 100px;
        left: -30px;
    }
}

</style>