<template>
    <div class="mechanical-world">
        <div>
            <div class="birds t14-ani1"></div>
            <div class="aerostat t14-ani2"></div>
            <div class="wind-mill t14-ani3"></div>
            <div class="ufo t14-ani4"></div>
        </div>
    </div>
</template>

<style lang="scss">
@import url(/css_animations/index3.css);
@keyframes move-wheel {
  to {
    transform: rotate(360deg);
  }
}

@keyframes move-aerostat {
  to {
    transform: translate(350px, -1000px);
  }
}

@keyframes move-birds {
  to {
    transform: translateX(1000px);
  }
}

@keyframes move-ufo {
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(200px, 375px);
  }
}

.t14-ani1 {
  animation-name: move-birds;
  animation-duration: 30s;
}

.t14-ani2 {
    animation-name: move-aerostat;
    animation-duration: 20s;
    animation-delay: 5s;
}
.t14-ani3 {
  animation-name: move-wheel;
  animation-duration: 10s;
  animation-iteration-count: infinite;
}
.t14-ani4 {
  animation-name: move-ufo;
  animation-duration: 10s;
}

</style>