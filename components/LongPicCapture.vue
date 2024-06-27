<script setup>
import 'element-plus/dist/index.css'
import { ElButton, ElMessage } from 'element-plus'
import html2canvas from 'html2canvas';

const handleCapture = () => {
    const selector = '#VPContent > div > div > div.content'
    const captureDiv = document.querySelector(selector)
    console.log(captureDiv)
    if (!captureDiv) {
        ElMessage.error(`没有找到内容元素：${selector}`)
        return
    }

    // 调整输出样式
    captureDiv.style.width = '430px'
    document.querySelector('.long-pic-cap-button').style.display = 'none'
    captureDiv.style.fontSize = 'x-large'
    const pDoms = [...document.querySelectorAll('#VPContent > div > div > div.content p')]
    pDoms.forEach(v => v.style.lineHeight = '44px')
    captureDiv.style.padding = '100px 40px'
    if ([...document.querySelector('html').classList].includes('dark')) {
        document.querySelector('html').classList.remove('dark')
    }
    const footerDom = document.querySelector('#VPContent > div > div > div.content > div > footer')
    footerDom.innerHTML = '<div style="font-size: medium;">长图由thebextxt.cc x vitepress 生成</div>'

    html2canvas(captureDiv).then(canvas => {
        // 将canvas转换为dataURL，即Base64编码的图片
        const imageDataUrl = canvas.toDataURL('image/png');
        
        // 可以将此dataURL设置为img的src，或保存为文件等
        const link = document.createElement('a')
        link.href = imageDataUrl
        link.download = 'hikari_vitepress_long_pic_output.png'
        link.style.display = 'none'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        ElMessage.success('生成完毕，将要刷新页面以重置布局')
        setTimeout(() => {
            location.reload()
        }, 1000)
    })
}
</script>
<template>
    <el-button class="long-pic-cap-button" @click="handleCapture">生成长图</el-button>
</template>
<style>
.long-pic-cap-button {
    background-color: #35353A;
    color: #fff;
}
html.dark .long-pic-cap-button{
    background-color: #fff;
    color: #000;
}
</style>