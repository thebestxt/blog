<template>
    <div class="ancient" style="height: 600px;">
      <div class="lift-top">
        <div id="task4_wheel" class="platform task4_wheel_ani">
          <span class="stone-wheel"></span>
        </div>
      </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

.lift-top::before {
    background: url(/css_animations/rope-top.svg) 0 0 no-repeat !important;
}

.task4_wheel_ani {
  animation-name: lift-up;
  animation-duration: 3s;
}

@keyframes lift-up {
  0% {
    transform: translateY(0px);
  }
  50%, 80% {
    transform: translateY(-50px);
  }
  100% {
    transform: translateY(-300px);
  }
}

</style>