<script setup>
import { onMounted } from 'vue'
import { ChatSquare } from '@element-plus/icons-vue'

onMounted(() => {
    // 建立连接
    const url = 'ws://localhost:5273'
    const ws = new WebSocket(`${url}/chatroom`);

    // 连接打开时
    ws.onopen = () => {
        console.log('Connected to server');
        
        // 发送消息示例
        ws.send(JSON.stringify({
            type: 'chat',
            message: 'Hello, server!'
        }));
    };

    // 接收消息
    ws.onmessage = (event) => {
        try {
            console.log('Received:', event.data);
            const data = JSON.parse(event.data);
            console.log('Received2:', data);
        } catch (error) {
            console.error('Failed to parse message:', error);
        }
    };

    // 连接关闭时
    ws.onclose = () => {
        console.log('Disconnected from server');
    };

    // 发生错误时
    ws.onerror = (error) => {
        console.error('WebSocket error:', error);
    };
})
</script>
<template>
    <div class="chatroom-container">
        <ChatSquare class="icon" />
    </div>
</template>
<style lang="scss">
.chatroom-container {
    width: 40px;
    height: 40px;
    border-radius: 20px;
    position: fixed;
    right: 0;
    bottom: 20vh;
    background-color: white;
    box-shadow: #efeff5 -1px 1px 0 10px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    .icon {
        width: 30px;
        height: 30px;
    }
}
</style>