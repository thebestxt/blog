<template>
    <div class="ancient" style="height: 600px;">
        <div class="lift-bottom">
            <span id="task5_wheel" class="task5_wheel_ani stone-wheel"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

.task5_wheel_ani {
  animation-name: rotate;
  animation-duration: 3s;
}

@keyframes rotate {
  50% {
    transform: rotate(360deg);
  }
}


</style>