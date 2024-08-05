<script setup>
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
import MusicPlayer from '../../components/MusicPlayer.vue'
import CommentArea from '../../components/CommentArea.vue'
</script>

<template>
  <Layout>
    <!-- <template #nav-bar-content-after>
      <ElButton type="primary" size="small">登录 thebestxt.cc</ElButton>
    </template> -->
    <template #nav-bar-content-after>
        <MusicPlayer></MusicPlayer>
    </template>
    <template #doc-after>
      <CommentArea></CommentArea>
    </template>
  </Layout>
</template>
<style lang="scss">
.VPImage.image-src {
    margin: 10px 0;
    border-radius: 50%;
}
</style>