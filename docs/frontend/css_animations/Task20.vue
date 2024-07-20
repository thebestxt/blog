<template>
    <div class="scientific-world">
        <div>
            <div class="plane t20_ani1"></div>
            <div class="antenna t20_ani2"></div>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index4.css);

@keyframes move-plane {
  to {
    transform: translateX(-1000px);
  }
}

@keyframes move-antenna {
  to {
    transform: rotate(-60deg);
  }
}

.t20_ani1 {
  animation-name: move-plane;
  animation-duration: 10s;
}

.t20_ani2 {
  animation-name: move-antenna;
  animation-duration: 2s;
  animation-delay: 2s;
  animation-fill-mode: forwards;
}

</style>