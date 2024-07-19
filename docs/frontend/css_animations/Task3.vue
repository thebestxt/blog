<template>
    <div class="ancient" style="height: 600px;">
      <div class="lift-top">
        <div id="task3_wheel" class="platform task3_wheel_ani">
          <span class="stone-wheel"></span>
        </div>
      </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

.task3_wheel_ani {
  animation-name: lift-up;
  animation-duration: 3s;
}

@keyframes lift-up {
  from {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-250px);
  }
  100% {
    transform: translateY(-300px);
  }
}

</style>