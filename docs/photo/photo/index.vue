<script setup>
import data from './data.ts'
import { ElIcon, ElForm, ElFormItem, ElButton, ElSelect, ElOption } from 'element-plus'
import { ArrowRight } from '@element-plus/icons-vue'
import { onMounted, ref, computed } from 'vue'

const currentPhoto = ref({
    title: '',
    url: ''
})
const currentAlbum = ref({
    title: '',
    url: '',
    title: '',
    describe: '',
    createTime: '',
    position: '',
    items: []
})
const imageUrlTemplate = {
    normal: 'https://image-space.thebestxt.cc/website/photos/{url}',
    superCompress: 'https://image-space.thebestxt.cc/website/photos/{url}-super_compress'
}
const preloadImages = urls => {
    urls.forEach(url => {
        const img = new Image()
        img.src = url
    })
}

const showPhoto = (photo, preloadPhotos) => {
    console.log('showphoto', photo, preloadPhotos);
    
    currentPhoto.value = photo

    if (preloadPhotos && preloadPhotos.length > 0) {
        preloadImages(preloadPhotos.map(v => imageUrlTemplate.normal.replaceAll('{url}', v.url)))
    }
}

const showLeftDraw = ref(true)
const toggleLeftFraw = () => showLeftDraw.value = !showLeftDraw.value
const showRightDraw = ref(true)
const toggleRightDraw = () => showRightDraw.value = !showRightDraw.value

const fit = ref('contain')
const fitOptions = ref(['cover', 'contain', 'fill', 'none', 'scale-down'])
const fitPosition = ref('center')
const fitPositionOptions = ref(['center', 'left', 'right', 'top', 'bottom'])

const handleAlbumClick = (album) => {
    currentAlbum.value = album
    showPhoto(album.items[0])
}

const theme = ref('dark')
const toggleTheme = () => theme.value = theme.value === 'light' ? 'dark' : 'light'
const handleBack = () => {
    history.back()
}
onMounted(() => {
    console.log('data', data)
    
    if (data.length > 0 && data[0].items.length > 0 && data[0].items[0].url) {
        currentAlbum.value = data[0]
        showPhoto(data[0].items[0])
    }
})
</script>
<template>
    <div :class="['photo-container', theme]">
        <img :style="{'object-fit': fit, 'object-position': fitPosition}" :src="imageUrlTemplate.normal.replaceAll('{url}', currentPhoto.url)" class="photo"></img>
        <img :src="imageUrlTemplate.superCompress.replaceAll('{url}', currentPhoto.url)" class="photo-bg"></img>
        <div :class="['left-draw', `left-draw-${showLeftDraw ? 'show' : 'hide'}`]">
            <div class="left-draw-handle" @click="toggleLeftFraw">
                <el-icon class="left-draw-handle-arrow" size="20px" color="white"><ArrowRight /></el-icon>
            </div>
            <div class="back" @click="handleBack">返回</div>
            <div class="albums-title">相册列表</div>
            <div class="albums">
                <div
                    v-for="(v, k) in data"
                    :key="k"
                    :class="['album-item', currentAlbum.title === v.title ? 'active' : '']"
                    @click="handleAlbumClick(v)">
                    <div class="title">{{ v.title }}</div>
                    <div class="describe" v-if="v.describe">{{ v.describe }}</div>
                    <div class="create_time" v-if="v.createTime || v.position">
                        <span v-if="v.createTime">{{ v.createTime }}</span>
                        <span class="position" v-if="v.position">{{ v.position }}</span>
                    </div>
                </div>
            </div>
        </div>
        <el-form class="setting-form">
            <!-- <el-form-item>
                <el-button size="small" @click="toggleTheme">主题：{{ theme }}</el-button>
            </el-form-item> -->
            <el-form-item style="margin-left: 10px;" label="缩放方式">
                <el-select style="min-width: 150px;" v-model="fit" size="small">
                    <el-option
                        v-for="(v, k) in fitOptions"
                        :key="k"
                        :value="v">
                        {{ v }}
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item style="margin-left: 10px;" label="对齐方式">
                <el-select style="min-width: 150px;" v-model="fitPosition" size="small">
                    <el-option
                        v-for="(v, k) in fitPositionOptions"
                        :key="k"
                        :value="v">
                        {{ v }}
                    </el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <div :class="['right-draw', `right-draw-${showRightDraw ? 'show' : 'hide'}`]">
            <div class="right-draw-handle" @click="toggleRightDraw">
                <el-icon class="right-draw-handle-arrow" size="20px" color="white"><ArrowRight /></el-icon>
            </div>
            <div class="photos">
                <div
                    v-for="(v, k) in currentAlbum.items"
                    :key="k"
                    :class="['photo-item', currentPhoto.url === v.url ? 'active' : '']"
                    @click="showPhoto(v)">
                    <img class="photo-item-img" :src="imageUrlTemplate.superCompress.replaceAll('{url}', v.url)" alt="">
                </div>
            </div>
        </div>
        <div class="photo-detail" v-if="currentPhoto.describe">
            <div class="detail-text">{{ currentPhoto.describe }}</div>
        </div>
        <div class="forbid-mobile">
            <div class="forbid-mobile-text">横屏访问</div>
        </div>
    </div>
</template>
<style lang="scss">
.photo-container {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    position: absolute;
    left: 0;
    top: 0;

    .photo {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        z-index: 100;
        transition: ease-in-out 0.5s all;
    }

    .photo-bg {
        @extend .photo;
        z-index: 99;
        filter: blur(10px); /* 添加模糊效果 */

    }

    $drawBgColor: rgba($color: #000, $alpha: 0.3);
    $drawBgColorLight: rgba($color: #fff, $alpha: 0.3);
    .left-draw {
        position: absolute;
        width: 15vw;
        height: 100%;
        background-color: $drawBgColor;
        top: 0;
        transition: left ease-in-out 0.3s, background-color ease-in-out 0.2s;
        z-index: 101;
        display: flex;
        flex-direction: column;

        &.left-draw-show {
            left: 0;

            .left-draw-handle-arrow {
                transform: rotate(180deg);
            }
        }
        &.left-draw-hide {
            left: -15vw;

            .left-draw-handle-arrow {
                transform: rotate(0deg);
            }
        }

        .left-draw-handle {
            position: absolute;
            width: 20px;
            height: 100px;
            right: -20px;
            top: calc(50% - 50px);
            background-color: $drawBgColor;
            border-radius: 0 10px 10px 0;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all ease-in-out 0.3s;
        }

        .back {
            font-size: small;
            color: white;
            font-weight: 600;
            margin: 50px 20px;
            margin-bottom: 10px;
            cursor: pointer;
        }
        .albums-title {
            font-size: x-large;
            color: white;
            font-weight: 600;
            margin: 50px 20px;
            margin-top: 10px;
        }
        .albums {
            display: flex;
            flex-direction: column;
            margin: 0 20px;
            flex-grow: 1;
            overflow-y: scroll;

            .album-item {
                color: white;
                font-size: medium;
                font-style: italic;
                font-weight: 700;
                margin-bottom: 20px;

                &.active {
                    .describe, .create_time {
                        display: block;
                    }
                    .position {
                        display: inline-block;
                    }
                    .title {
                        color: #008EED;
                        &::before {
                            content: '👉 ';
                        }
                    }
                }
                .title {
                    cursor: pointer;
                }
                .describe, .create_time, .position {
                    margin-left: 15px;
                    display: none;
                    font-weight: 400;
                    font-size: small;
                }
                .describe {}
                .create_time::before {
                    content: '拍摄于 ';
                }

                &:hover {
                    .title {
                        text-decoration: underline;
                    }
                    .describe, .create_time {
                        display: block;
                    }
                    .position {
                        display: inline-block;
                    }
                }
            }
        }
    }

    .setting-form {
        position: absolute;
        left: 0;
        top: 0;
        width: 100vw;
        height: 44px;
        margin: 0 20px;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
        z-index: 101;

        --el-text-color-regular: black;
        // --el-color-primary: black;
    }

    .right-draw {
        @extend .left-draw;
        right: 0;
        left: auto;
        transition: background-color 0.3s ease-in-out, right 0.3s ease-in-out;

        &.right-draw-show {
            right: 0;

            .right-draw-handle-arrow {
                transform: rotate(0deg);
            }
        }
        &.right-draw-hide {
            right: -15vw;

            .right-draw-handle-arrow {
                transform: rotate(180deg);
            }
        }
        .right-draw-handle {
            @extend .left-draw-handle;
            left: -20px;
            right: auto;
            transform: rotate(0deg);
            border-radius: 10px 0 0 10px;
        }
        .photos {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            padding: 20px 0;
            overflow-y: scroll;
    
            .photo-item {
                width: 80%;
                margin-left: 10%;
                margin-bottom: 20px;

                &.active {
                    box-shadow: 0 0 10px 10px #ffffffa1;
                }
    
                .photo-item-img {
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    object-fit: cover;
                    object-position: center;
                }
            }
        }
    }

    .photo-detail {
        position: absolute;
        left: 0;
        bottom: 50px;
        width: 100vw;
        display: flex;
        flex-direction: row;
        justify-content: center;

        .detail-text {
            max-width: 50%;
            max-height: 200px;
            padding: 10px 20px;
            background-color: $drawBgColor;
            opacity: 1;
            color: white;
            font-size: smaller;
            font-weight: 300;
            z-index: 101;
        }
    }

    .forbid-mobile {
        position: absolute;
        left: 0;
        top: 0;
        width: 100vw;
        height: 100vh;
        background-color: rgba($color: #000000, $alpha: 0.9);
        z-index: 102;
        display: none;
        flex-direction: row;
        justify-content: center;
        align-items: center;

        .forbid-mobile-text {
            color: white;
            font-size: x-large;
            font-weight: 600;
        }
    }

    @media (max-width: 768px) {
        .forbid-mobile {
            display: flex;
        }
    }

    &.light {
        .left-draw,
        .right-draw,
        .left-draw-handle,
        .right-draw-handle {
            background-color: $drawBgColorLight;
        }
    }
}
</style>

