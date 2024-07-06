<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useData, useRouter } from 'vitepress'
import footer from '../.vitepress/configs/footer.mts';
footer.message = '<a href="https://beian.miit.gov.cn/" target="_blank">辽ICP备16009524号-8</a>'

const router = useRouter()

import _nav from '../.vitepress/configs/nav.mts'
const nav = ref([])
const currNav = ref(0)
const lastNav = ref([])
const termDash = ref(false)
const termDashText = ref('')

const pageHeaderHeight = 0
const pageFooterHeight = 0

const calcPageHeight = computed(() => `calc(100vh - ${pageHeaderHeight}px - ${pageFooterHeight}px)`)

const block1MaskMarginTop = ref('calc(100vw / -20)')

const maskAnimPlayDone = ref(false)

const showHelloDash = ref(false)

const termPromptText = 'TheBestXT.cc - guest: ~$'
const termHelloText = ref([])

onMounted(() => {
    setTimeout(() => {
        block1MaskMarginTop.value = '-500vh'
        setTimeout(() => {
            maskAnimPlayDone.value = true
            setTimeout(() => {
                termHelloText.value.push(`${termPromptText} 欢迎访问 TheBestXT.cc`)
                setTimeout(() => {
                    termHelloText.value.push(`${termPromptText} 请选择你的目的地`)
                    setTimeout(() => {
                        termHelloText.value.push(`${termPromptText} （当然也不是不可以用顶部导航啦）`)

                        termDash.value = true
                        termDashText.value = 'Login...'
                        setTimeout(() => {
                            termDash.value = false
                            nav.value = [{ text: '显示导航栏', showNav: true }, ...JSON.parse(JSON.stringify(_nav))]
                        }, 1000)
                    }, 1000)
                }, 1000)
            }, 1000)
        }, 1500)
    }, 2000)
    document.addEventListener('keydown', handleKeyboardPress);
    setInterval(() => {
        showHelloDash.value = !showHelloDash.value
    }, 500)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyboardPress);
})

const showNav = () => {
    document.querySelector('.VPNav').style.marginTop = '0'
    document.querySelector('.VPLocalNav') ? document.querySelector('.VPLocalNav').style.marginTop = '0' : ''
    document.querySelector('.VPContent').style.paddingTop = '64px'
}
const handleKeyboardPress = e => {
    console.log('key press', e)
    switch (e.code) {
        case 'ArrowUp': handleKeyboardUp(); break
        case 'ArrowDown' : handleKeyboardDown(); break
        case 'Enter' : handleKeyboardEnter(); break
    }
}
const handleKeyboardUp = () => {
    if (currNav.value === 0) return
    currNav.value --
}
const handleKeyboardDown = () => {
    if (currNav.value === nav.value.length - 1) return
    currNav.value ++
}
const handleKeyboardEnter = () => {
    const currentNav = nav.value.at(currNav.value)
    if (currentNav && currentNav.items && currentNav.items.length > 0) {
        lastNav.value = JSON.parse(JSON.stringify(nav.value))
        nav.value = []
        termDash.value = true
        termDashText.value = '请稍等'
        setTimeout(() => {
        termDash.value = false
            nav.value = [
                { text: '..', last_fold: true },
                ...JSON.parse(JSON.stringify(currentNav.items))
            ]
            currNav.value = 1
        }, 1000)
    } else if(currentNav.showNav) {
        showNav()
        nav.value = []
        termDash.value = true
        termDashText.value = '(已退出终端)'
    } else if (currentNav.last_fold) {
        nav.value = JSON.parse(JSON.stringify(lastNav.value))
        currNav.value = 0
    } else if (currentNav.link) {
        showNav()
        router.go(currentNav.link)
    }
}
</script>

<template>
    <div :style="{minHeight: calcPageHeight}" class="hikari-vp-homepage-container">
        <div :style="{height: calcPageHeight}" class="homepage-block homepage-block-1">
            <div class="content-container">
                <span class="hello">
                    Welcome to TheBestXT.cc<div class="dash" :style="{opacity: showHelloDash ? 1 : 0}"></div>
                </span>
                <!-- 在这画个苹果控制台 注意夜间模式 -->
                <div class="term-container">
                    <div class="term-titlebar">
                        <div class="term-titlebar-btn term-close-btn"></div>
                        <div class="term-titlebar-btn term-min-btn"></div>
                        <div class="term-titlebar-btn term-fullscreen-btn"></div>
                    </div>
                    <div class="term-line" v-for="(v, k) in termHelloText" :key="k">{{ v }}</div>
                    <div class="term-line loading" v-show="termDash">TheBestXT.cc - guest: ~$ {{ termDashText }}<span class="dash"></span> </div>
                    <div
                        v-for="(v, k) in nav"
                        :key="k"
                        class="term-line term-line-options">
                        <span class="choosed"> {{ currNav === k ? '>' : '·' }} </span>
                        {{ v.text }}
                    </div>
                </div>
            </div>
            <div class="mask-container" v-show="!maskAnimPlayDone">
                <div
                    v-for="i in 20"
                    class="mask-column"
                    :style="{marginTop: block1MaskMarginTop}">
                    <div
                        v-for="j in 50"
                        class="mask-column-block">
                    </div>
                </div>
            </div>
        </div>
        <div class="vt-homepage-footer">
            <div class="footer-row footer-row1" v-html="footer.message"></div>
            <div class="footer-row footer-row1" v-html="footer.copyright"></div>
        </div>
        <!-- <div :style="{height: calcPageHeight}" v-show="maskAnimPlayDone" class="homepage-block homepage-block-2">
            第2块
        </div> -->
    </div>
</template>

<style lang="scss">
.VPNav, .VPLocalNav {
    margin-top: -64px;
    transition: linear 0.5s margin-top !important;
}
.VPContent {
    padding-top: 0 !important;
}
@font-face {
    font-family: 'pixel';
    src: url('/font/diandianxiangsutifangxing.ttf');
}

.dark .term-container {
    background-color: #fff;
}
.hikari-vp-homepage-container {
    width: 100%;
    .homepage-block {
        width: 100%;
        position: relative;

        &.homepage-block-1 {
            // background-color: aqua;
            overflow-y: hidden;

            .mask-container {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: row;
                // background-color: bisque;
                position: absolute;
                left: 0;
                top: 0;

                .mask-column {
                    min-height: 100vh;
                    width: calc(100% / 20);
                    // background-color: red;
                    // box-shadow: inset 1px 1px #efeff5;
                    display: flex;
                    flex-direction: column;
                    transition: margin-top linear 5s;

                    .mask-column-block {
                        width: calc(100vw / 20);
                        height: calc(100vw / 20);
                        border-radius: 50%;
                        background-color: #DD4614;
                        border: solid 2px #000;
                        flex-shrink: 0;
                        margin-bottom: -70%;
                    }
                }
            }

            .content-container {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
                padding-top: 64px;
                justify-content: center;
                align-items: center;

                .hello {
                    font-family: 'pixel';
                    font-size: 3em;
                    .dash {
                        width: 0.3em;
                        height: 10px;
                        display: inline-block;
                        border-bottom: solid 1px #191919;
                        transition: opacity linear 0.5s;
                    }
                }
                .term-container {
                    margin-top: 50px;
                    background-color: #252526;
                    color: #fff;
                    border-radius: 14px;
                    display: flex;
                    flex-direction: column;
                    width: 500px;
                    height: 400px;
                    
                    .term-titlebar {
                        width: 100%;
                        height: 30px;
                        background-color: #3C3C3C;
                        border-radius: 14px 14px 0 0;
                        display: flex;
                        flex-direction: row;
                        align-items: center;
                        .term-titlebar-btn {
                            width: 12px;
                            height: 12px;
                            border-radius: 50%;
                            background-color: #fff;
                            &.term-close-btn {
                                margin-left: 10px;
                                background-color: #EC6B60;
                            }
                            &.term-min-btn {
                                margin-left: 5px;
                                background-color: #F4BF4F;
                            }
                            &.term-fullscreen-btn {
                                margin-left: 5px;
                                background-color: #63C755;
                            }
                        }
                    }
                    .term-line {
                        margin: 5px 15px;
                        font-size: medium;
                        font-family: 'pixel';

                        .dash {
                            width: 0.5em;
                            height: 10px;
                            display: inline-block;
                            border-bottom: solid 1px #fff;
                        }
                        .dark .dash {
                            border-bottom-color: #191919;
                        }
                    }
                }
            }
        }
        // &.homepage-block-2 {
        //     background-color: blueviolet;
        // }
    }
    .vt-homepage-footer {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;

        .footer-row {
            font-size: xx-small;
            text-align: center;
        }
    }
}
</style>