<script setup>
import { onMounted, ref, nextTick, inject } from 'vue'
import TypeWriter from './TypeWriter.vue'
import { ElButton, ElIcon } from 'element-plus';
import { User, ArrowRight, Link, SwitchFilled, Guide, Medal, Picture } from '@element-plus/icons-vue';
import footer from '../.vitepress/configs/footer.mts'
import { useRouter } from 'vitepress';
const router = useRouter()
const handleJump = url => {
    router.go(url)
}
onMounted(() => {
    
})
</script>
<template>
    <div class="homepage-banner-container">
        <div class="icon"></div>
        <div class="website-title">TheBestXT.cc</div>
        <TypeWriter class="slogan" text="从前从前，有个人爱你很久"></TypeWriter>

        <div class="nav-describe">
            <div>主业是前端开发工程师。</div>
            <div>以编程为爱好，并以终生编程为目标。永远对未知的事物充满好奇心。</div>
            <div>业余时间用来探索未知，开源、游戏、摄影、写作等都是我的爱好。</div>
            <div>欢迎来到我的博客，请随意参观。如果能帮到你，那更是荣幸之至。</div>
        </div>

        <div class="btns">
            <ElButton class="btn-item" round color="#2c49a5" size="large" @click="handleJump('/frontend/frontend/')">
                开始阅读
                <ElIcon><ArrowRight></ArrowRight></ElIcon>
            </ElButton>
            <ElButton class="btn-item btn-link" link round color="#2c49a5" size="large" :icon="User" @click="handleJump('/pages/about')">
                关于我：XT
            </ElButton>
        </div>
        
        <div class="btns links">
            <ElButton class="btn-item btn-link" link round color="#2c49a5" size="large" :icon="Medal" @click="handleJump('/frontend/opensource/')">开源贡献</ElButton>
            <ElButton class="btn-item btn-link" link round color="#2c49a5" size="large" :icon="SwitchFilled" @click="handleJump('/game/about')">游戏房</ElButton>
            <!-- <ElButton class="btn-item" link round color="var(--vp-c-brand-1)" size="large" :icon="Picture" @click="handleJump('/photo/photo/')">摄影站</ElButton> -->
            <ElButton class="btn-item btn-link" link round color="#2c49a5" size="large" :icon="Link" @click="handleJump('/pages/friends')">友情链接</ElButton>
            <ElButton class="btn-item btn-link" link round color="#2c49a5" size="large" :icon="Guide" @click="handleJump('/pages/children')">作品站</ElButton>
        </div>

        <div class="footer" v-html="footer.message + footer.copyright"></div>
    </div>
</template>

<style lang="scss">
.homepage-banner-container {
    width: 100vw;
    height: 100vh;
    // background-color: pink;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .icon {
        background-image: url('/homepageLogo.jpg');
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background-size: contain;
        border: solid 2px var(--vp-c-brand-1);
        align-self: center;
        margin-top: 25vh;
    }
    .website-title {
        font-size: 4em;
        font-weight: 800;
        color: var(--vp-c-brand-1);
        width: 100%;
        text-align: center;
        margin-top: 30px;
    }
    .slogan {
        display: flex;
        flex-direction: row;
        justify-content: center;
        margin-top: 40px;
        font-size: 1.5em;
    }
    .nav-describe {
        font-size: 16px;
        color: #333;
        margin-top: 40px;
        width: 100%;
        // margin-left: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .btns {
        display: flex;
        flex-direction: row;
        justify-content: center;
        margin-top: 60px;
        &:nth-of-type(1) {
            margin-top: 30px;
        }
        .btn-item:nth-of-type(2) {
            margin-left: 20px;
        }
        .btn-item.btn-link {
            color: #2c49a5;
        }
    }
    .footer {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        position: absolute;
        width: 100%;
        bottom: 0;
        font-size: smaller;
        color: #666;
        a {
            text-decoration: underline;
        }
        span {
            margin: 0 10px;
        }
    }

    @media (max-width: 768px) {
        .icon {
            margin-top: 20vh;
        }
        .website-title {
            font-size: 2em;
        }
        .slogan {
            font-size: 1.3em;
        }
        .nav-describe {
            margin: 40px 1em 20px 1em;
            transform: translateX(0);
            font-size: 13px;
        }
        .btns {
            margin-top: 20px;
        }
        .links {
            .btn-item {
                margin: 0 0px;
                &.el-button {
                    margin-left: 0;
                    padding: 6px 4px;
                }
            }
        }
        .footer {
            display: flex;
            flex-direction: column;
            align-items: center;
        }
    }
}
</style>
