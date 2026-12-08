<script setup>

</script>
<template>
    <div class="note-houdini-container2">

    </div>
</template>
<style lang="css">
@property --direc {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
}
.note-houdini-container2 {
    --direc: 0deg;
    background: linear-gradient(var(--direc), #5ddcff, #3c67e3 43%, #4e00c2);
    position: relative;
    width: 200px;
    height: 500px;
    border-radius: 20px;
    margin-top: 20px;
    animation: spin 3s linear infinite;
}

.note-houdini-container2::before {
    content: '';
    position: absolute;
    inset: 0px;
    background: inherit;
    border-radius: inherit;
    z-index: -1;
    filter: blur(20px);
}
.note-houdini-container2::after {
    content: '';
    position: absolute;
    inset: 8px;
    background: #191c29;
    border-radius: inherit;
}

@keyframes spin {
    to {
        /* background: linear-gradient(360deg, #5ddcff, #3c67e3 43%, #4e00c2); */
        --direc: 360deg;
    }
}
</style>