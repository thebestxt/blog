<template>
    <div class="scientific">
        <div class="tube">
            <span class="bubbles t15_ani_3"></span>
            <span class="reagent t15_ani_1"></span>
        </div>
        <div class="tube">
            <span class="bubbles t15_ani_4"></span>
            <span class="reagent t15_ani_2 experimental-reagent"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index4.css);
.t15_ani_3, .t15_ani_4 {
  animation-name: blink;
  animation-duration: 2s;
}

@keyframes blink {
  50% {
    opacity: 1;
  }
}

@keyframes reaction {
  0% {
    background-color: #01ff70;
  }

  100% {
    background-color: #ff4136;
  }
}

.t15_ani_1, .t15_ani_2 {
  animation-name: reaction;
  animation-duration: 3s;
  animation-delay: 2s;
}

.experimental-reagent {
  animation-fill-mode: forwards;
}
</style>
