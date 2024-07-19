<template>
    <div class="ancient" style="height: 600px;">
        <div class="lift-bottom">
            <span id="task6_wheel" class="task6_wheel_ani stone-wheel"></span>
        </div>
    </div>
</template>
<style lang="scss">
@import url(/css_animations/index.css);

.lift-top::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    width: 20px;
    height: 100%;
    margin-left: -10px;
    background: url(/css_animations/rope-bottom.svg) 0 0 no-repeat;
}
.lift-top::after {
    display: none;
}
.task6_wheel_ani {
    animation-name: rotate, move;
    animation-duration: 3s, 6s;
}

@keyframes rotate {
  50% {
    transform: rotate(360deg);
  }
}

@keyframes move {
  50% {
    bottom: 0px;
  }
  100% {
    bottom: -50px;  
  }
}


</style>