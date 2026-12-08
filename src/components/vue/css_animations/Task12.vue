<template>
    <div class="mechanical">
        <div class="alarm-clock">
            <span class="bell task12-ani"></span>
            <span class="arrow-small task12-ani1"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index2.css);

@keyframes rotate {
  to {
    transform: rotate(360deg);  
  }  
}

.task12-ani1 {
  animation-name: rotate;
  animation-duration: 1s;
}

@keyframes ding {
  33% {
    transform: translateX(-15px);  
  }
  
  66% {
    transform: translateX(15px)
  }
}

.task12-ani {
  animation-name: ding;
  animation-duration: 1s;
}
</style>
