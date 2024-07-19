<template>
    <div class="mechanical">
        <div class="clock">
            <span id="task8_wheel" class="clock-arrow task8_wheel_ani"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index2.css);
@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(90deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

.task8_wheel_ani {
  animation-name: rotate;
  animation-duration: 2s;
    animation-iteration-count: 2;
}
</style>
