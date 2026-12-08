<template>
    <div class="mechanical">
        <div class="alarm-clock">
            <span class="bell task13-ani1"></span>
            <span class="arrow-small task13-ani"></span>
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

.task13-ani1 {
  animation-name: ding;
  animation-duration: 100ms;        
  animation-iteration-count: 10;    
  animation-delay: 1s;           
}

@keyframes ding {
  33% {
    transform: translateX(-15px);  
  }
  
  66% {
    transform: translateX(15px)
  }
}

.task13-ani {
  animation-name: rotate;
  animation-duration: 1s;
}
</style>
