<template>
    <div class="mechanical">
        <div class="mechanism">
            <span class="gear-big task9_ani"></span>
            <span class="gear-small task9_ani1"></span>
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

.task9_ani {
  animation-name: clockwise;
  animation-duration: 2s;
}

.task9_ani1 {
  animation-name: counterclockwise;
  animation-duration: 2s;
}

.task9_ani, .task9_ani1 {
//   animation-direction: reverse;  
}

</style>
