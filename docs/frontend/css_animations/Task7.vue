<template>
    <div class="ancient-world">
        <div>
            <div class="comet"></div>
            <div class="sun-small"></div>
            <div class="clouds"></div>
            <div class="water"></div>
            <div class="ship"></div>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

@keyframes move-clouds {
  to {
    transform: translateX(-1000px);  
  }
}

@keyframes move-sun {
    to {
      transform: translate(350px, -400px);  
    }
}

@keyframes move-ship {
  to {
    transform: translateX(1000px);  
  }  
}

.ship {
  animation-name: move-ship;
  animation-duration: 40s;
}

.clouds {
  animation-name: move-clouds;
  animation-duration: 40s;
}

.sun-small {
  animation-name: move-sun;
  animation-duration: 10s;
}

.comet {
  animation-name: move-comet;
  animation-duration: 10s;
}

@keyframes move-comet {
  100% {
    transform: translate(500px, 400px);
  }
}
</style>
