
<template>
    <div class="stone">
      <div id="task1_wood-wheel" class="wood-wheel wood-wheel-ani"></div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.wood-wheel-ani {
  animation-name: rotate;
  animation-duration: 2s;
}
</style>