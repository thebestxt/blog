<script setup>
import { ref, onMounted } from 'vue'
import { ElButton, ElTag } from 'element-plus'
import { useRouter } from 'vitepress';

const router = useRouter()

const show = ref(true)
const toggleShow = () => show.value = !show.value

const progress = ref(0)

const audioDom = ref(null)

onMounted(() => {
    audioDom.value = document.getElementById('audioRef')
    audioDom.value.addEventListener('timeupdate', () => {
        // console.log('time update', audioDom.currentTime, audioDom.duration)
        progress.value = Math.ceil(audioDom.value.currentTime / audioDom.value.duration * 100)
    })
})

const handlePlay = () => {
    audioDom.value.play()
}
const handleStop = () => {
    audioDom.value.pause()
}
const handleAbout = () => {
    router.go('/pages/papperhouse.html')
}
</script>
<template>
    <!-- <Teleport to="body"> -->
        <div :class="['music-player-container', show ? 'player-show' : 'player-hide']">
            <img :class="['arrow', show ? 'arrowRotate' : '']" src="/arrow-circle.svg" @click="toggleShow"></img>
            <audio id="audioRef" class="audio" src="/media/papperhouse.m4a" loop></audio>
            <div class="mask">
                <ElButton size="small" style="margin-left: 20px;" round type="primary" @click="handlePlay">播放</ElButton>
                <ElButton size="small" round type="danger" @click="handleStop">暂停</ElButton>
                <ElButton size="small" round type="" @click="handleAbout">这首歌？</ElButton>
                <ElTag style="margin-left: 20px;">{{ progress }}%</ElTag>
            </div>
        </div>
    <!-- </Teleport> -->
</template>
<style lang="scss" scoped>

html.dark .music-player-container {
    background-color: #28282c;

    .mask {
        background-color: #28282c;
    }

}
.music-player-container {
    width: 400px;
    height: 64px;
    position: fixed;
    top: 64px;
    // left: -320px;
    background-color: rgba($color: #000, $alpha: 0.1);
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0 10px 20px;
    border-radius: 32px;
    transition: linear 0.3s right;

    &.player-show {
        right: 0;
    }
    &.player-hide {
        right: -320px;
    }

    .audio {
        width: 300px;
        // height: 100%;
    }
    .arrow {
        width: 40px;
        cursor: pointer;
        transition: ease 0.3s all;
        transform: rotateY(180deg);
        &.arrowRotate {
            transform: rotateY(0);
        }
    }
    .mask {
        width: 320px;
        height: 100%;
        position: absolute;
        top: 0;
        right: 0;
        background-color: #e5e5e5;
        display: flex;
        flex-direction: row;
        // flex-wrap: wrap;
        align-items: center;
    }
}

@media screen and (max-width: 680px) {
    .music-player-container {
        display: none;
    }
}
</style>