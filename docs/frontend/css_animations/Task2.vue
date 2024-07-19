
<template>
    <div class="stone">
      <div id="task2_wheel" class="barrow-wheel task2_wheel_ani"></div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

@keyframes rotate {
  50% {
    transform: rotate(-90deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.task2_wheel_ani {
  animation-name: rotate;
  animation-duration: 2s;
}


</style>