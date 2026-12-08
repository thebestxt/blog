<script setup>

</script>
<template>
    <div class="note-houdini-container">

    </div>
</template>
<style lang="css">
.note-houdini-container {
    background: linear-gradient(8deg, #5ddcff, #3c67e3 43%, #4e00c2);
    position: relative;
    width: 200px;
    height: 500px;
    border-radius: 20px;
    margin-top: 20px;
    animation: spin 3s linear infinite;
}

.note-houdini-container::before {
    content: '';
    position: absolute;
    inset: 0px;
    background: inherit;
    border-radius: inherit;
    z-index: -1;
    filter: blur(20px);
}
.note-houdini-container::after {
    content: '';
    position: absolute;
    inset: 8px;
    background: #191c29;
    border-radius: inherit;
}

@keyframes spin {
    to {
        background: linear-gradient(360deg, #5ddcff, #3c67e3 43%, #4e00c2);
    }
}
</style>