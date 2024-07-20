<template>
    <div class="scientific">
        <div class="battery">
            <span class="energy-logo"></span>
            <span class="t17_ani1 energy-fill"></span>
        </div>
        <div class="battery">
            <span class="energy-logo"></span>
            <span class="t17_ani2 energy-fill mega-energy-fill"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index4.css);
.energy-logo {
  animation-name: vibrate;
  animation-duration: 2s;
}

@keyframes vibrate {
  50% {
    transform: scale(1.2);
  }
}

@keyframes power {
  0% {
    width: 150px;
    background-color: #01ff70;
  }
  50% {
    background-color: #ffdc00;
  }
  100% {
    width: 30px;
    background-color: #ff4136;
  }
}

.t17_ani2, .t17_ani1 {
  animation-name: power;
  animation-duration: 2s;
  animation-delay: 2s;
}

.mega-energy-fill {
  animation-fill-mode: backwards;  
}

</style>
