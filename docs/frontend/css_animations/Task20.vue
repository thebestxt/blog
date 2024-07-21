<template>
    <div class="scientific-world">
      <div>
        <div class="plane t20_ani1"></div>
        <div class="antenna t20_ani2"></div>
        <div class="car t20_ani3"></div>
        <div class="fog-1 t20_ani4"></div>
        <div class="fog-2 t20_ani5"></div>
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

@keyframes move-car {
  to {
    transform: translateX(-350px);
  }
}

@keyframes show-fog {
  to {
    opacity: 1;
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
.t20_ani3 {
  animation-name: move-car;
  animation-duration: 4s;
  animation-delay: 5s;
  animation-fill-mode: forwards;
}
.t20_ani4, .t20_ani5 {
  animation-name: show-fog;
  animation-duration: 1s;
  animation-iteration-count: 2;
  animation-direction: alternate;
}
.t20_ani4 {
  animation-delay: 9s;  
}
.t20_ani5{
  animation-delay: 10s;  
}

</style>