<template>
    <div class="mechanical">
        <div class="alarm-clock">
            <span class="bell task11-ani"></span>
            <span class="arrow-small task11-ani1"></span>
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

.task11-ani1 {
  
  animation-name: rotate;
  animation-duration: 1s;
}
</style>
