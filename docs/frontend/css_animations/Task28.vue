<template>
    <div class="cosmic">
        <div class="earth">
        <div class="rocket departure ani_282">
            <span class="fuel ani_281"></span>
        </div>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index5.css);
.ani_281 {
  animation-name: fire;
  animation-duration: 1s;
  animation-fill-mode: forwards;
}

@keyframes fire {
  to {
    opacity: 1;
  }
}


@keyframes fly {
  to {
    transform: rotate(40deg) translate(0px, -500px);
  }
}

@keyframes dispear {
    to {
        opacity: 0;
    }
}

.ani_282 {
  animation-name: fly, dispear;
  animation-duration: 1s;
  animation-delay: 1s 2s;
  animation-timing-function: ease-in;
  animation-fill-mode: forwards;
}
</style>
