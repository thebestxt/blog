<template>
    <div class="mechanical">
        <div class="mechanism">
            <span class="gear-big task10-ani"></span>
            <span class="gear-small task10-ani1"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index2.css);

@keyframes clockwise {
  to {
    transform: rotate(180deg);
  }
}

@keyframes counterclockwise {
  to {
    transform: rotate(-180deg);
  }
}

.task10-ani {
  animation-name: clockwise;
  animation-duration: 2s;
}

.task10-ani1 {
  animation-name: counterclockwise;
  animation-duration: 2s;
}

.task10-ani, .task10-ani1 {                
  animation-iteration-count: 2;         
  animation-direction: alternate;       
  /* animation-direction: alternate; */
}                                       
</style>
