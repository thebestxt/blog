<script setup>
import { onMounted } from 'vue'

onMounted(() => {
    console.clear();

    // theme
    const root = document.documentElement;
    const themeButtons = document.querySelectorAll('.c-theme');

    // animate icon on change theme
    const animateIcon = el => {
        el.classList.add('c-theme--is-animating')
            setTimeout(() => {
                el.classList.remove('c-theme--is-animating')
            }, 300)
    }

    // themes
    const lightMode = () => {
        root.classList = 'theme--light'
        themeButtons.forEach(button => {
            button.classList.remove('c-theme--active')
            animateIcon(button)
        })
    }

    const darkMode = (e) => {
        root.classList = 'theme--dark'
        themeButtons.forEach(button => {
            button.classList.add('c-theme--active')
            animateIcon(button)
        })
    }

    // default
    const defaultOnload = () => {
        darkMode()
        setTimeout(() => {
            lightMode()
        }, 800)
    }

    defaultOnload()

    // theme function
    const changeTheme = () => {
        let themeState = document.documentElement.classList.contains('theme--light');
        themeState ? 
            darkMode() :
        lightMode()
    }

    // assign theme function to theme buttons
    themeButtons.forEach(button => {
        button.addEventListener('click', changeTheme)
    })

    // Checkbox for zoom
    const demoCheck = document.getElementById('demoCheck')

    demoCheck.addEventListener('input', () => {
        let checkState = demoCheck.checked
        const activeState = () => {
            demoCheck.parentNode.classList.add('c-checkbox--active')
            themeButtons.forEach(button => {
                button.classList.add('c-theme--demo')
            })
        }
        const inactiveState = () => {
            demoCheck.parentNode.classList.remove('c-checkbox--active')
            themeButtons.forEach(button => {
                button.classList.remove('c-theme--demo')
            })
        }
        checkState ?
            activeState() :
            inactiveState()
    })
})
</script>
<template>
    <!-- Theme toggle from Stripe's API docs: https://stripe.com/docs/api-->
    <label class="c-checkbox c-checkbox--active">
    <input class="c-checkbox__input" id="demoCheck" type="checkbox" checked="checked"/><span class="c-checkbox__label">Zoom in?</span>
    </label>
    <button class="c-theme c-theme--demo">
    <div class="c-theme__track"></div>
    <div class="c-theme__knob">
        <div class="c-theme__icon-wrapper c-theme__icon-wrapper--light">
        <svg class="c-theme__icon" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.828 5.243L2.343 3.757a1 1 0 0 1 1.414-1.414l1.486 1.485a5.027 5.027 0 0 0-1.415 1.415zM7 3.1V1a1 1 0 1 1 2 0v2.1a5.023 5.023 0 0 0-2 0zm3.757.728l1.486-1.485a1 1 0 1 1 1.414 1.414l-1.485 1.486a5.027 5.027 0 0 0-1.415-1.415zM12.9 7H15a1 1 0 0 1 0 2h-2.1a5.023 5.023 0 0 0 0-2zm-.728 3.757l1.485 1.486a1 1 0 1 1-1.414 1.414l-1.486-1.485a5.027 5.027 0 0 0 1.415-1.415zM9 12.9V15a1 1 0 0 1-2 0v-2.1a5.023 5.023 0 0 0 2 0zm-3.757-.728l-1.486 1.485a1 1 0 0 1-1.414-1.414l1.485-1.486a5.027 5.027 0 0 0 1.415 1.415zM3.1 9H1a1 1 0 1 1 0-2h2.1a5.023 5.023 0 0 0 0 2zM8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fill-rule="evenodd"></path>
        </svg>
        </div>
        <div class="c-theme__icon-wrapper c-theme__icon-wrapper--dark">
        <svg class="c-theme__icon" viewBox="0 0 17 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.914 0a6.874 6.874 0 0 0-1.26 3.972c0 3.875 3.213 7.017 7.178 7.017.943 0 1.843-.178 2.668-.5C15.423 13.688 12.34 16 8.704 16 4.174 16 .5 12.41.5 7.982.5 3.814 3.754.389 7.914 0z" fill-rule="evenodd"></path>
        </svg>
        </div>
    </div>
    </button>
</template>

<style lang="scss">
html {
	--sail-gray50: #f7fafc;
	--sail-gray100: #e3e8ee;
	--sail-gray200: #c1c9d2;
	--sail-gray300: #a3acb9;
	--sail-gray400: #8792a2;
	--sail-gray500: #697386;
	--sail-gray600: #4f566b;
	--sail-gray700: #3c4257;
	--sail-gray800: #2a2f45;
	--sail-gray900: #1a1f36;
	--sail-blue50: #f5fbff;
	--sail-blue100: #d6ecff;
	--sail-blue200: #a4cdfe;
	--sail-blue300: #7dabf8;
	--sail-blue400: #6c8eef;
	--sail-blue500: #556cd6;
	--sail-blue600: #3d4eac;
	--sail-blue700: #2f3d89;
	--sail-blue800: #212d63;
	--sail-blue900: #131f41;
	--sail-cyan50: #edfdfd;
	--sail-cyan100: #c4f1f9;
	--sail-cyan200: #7fd3ed;
	--sail-cyan300: #4db7e8;
	--sail-cyan400: #3a97d4;
	--sail-cyan500: #067ab8;
	--sail-cyan600: #075996;
	--sail-cyan700: #06457a;
	--sail-cyan800: #093353;
	--sail-cyan900: #042235;
	--sail-green50: #efffed;
	--sail-green100: #cbf4c9;
	--sail-green200: #85d996;
	--sail-green300: #33c27f;
	--sail-green400: #1ea672;
	--sail-green500: #09825d;
	--sail-green600: #0e6245;
	--sail-green700: #0d4b3b;
	--sail-green800: #0b3733;
	--sail-green900: #082429;
	--sail-yellow50: #fcf9e9;
	--sail-yellow100: #f8e5b9;
	--sail-yellow200: #efc078;
	--sail-yellow300: #e5993e;
	--sail-yellow400: #d97917;
	--sail-yellow500: #bb5504;
	--sail-yellow600: #983705;
	--sail-yellow700: #762b0b;
	--sail-yellow800: #571f0d;
	--sail-yellow900: #3a1607;
	--sail-orange50: #fffaee;
	--sail-orange100: #fee3c0;
	--sail-orange200: #f8b886;
	--sail-orange300: #f5925e;
	--sail-orange400: #e56f4a;
	--sail-orange500: #c44c34;
	--sail-orange600: #9e2f28;
	--sail-orange700: #7e1e23;
	--sail-orange800: #5d161b;
	--sail-orange900: #420e11;
	--sail-red50: #fff8f5;
	--sail-red100: #fde2dd;
	--sail-red200: #fbb5b2;
	--sail-red300: #fa8389;
	--sail-red400: #ed5f74;
	--sail-red500: #cd3d64;
	--sail-red600: #a41c4e;
	--sail-red700: #80143f;
	--sail-red800: #5e1039;
	--sail-red900: #420828;
	--sail-purple50: #fff8fe;
	--sail-purple100: #fce0f6;
	--sail-purple200: #f0b4e4;
	--sail-purple300: #e28ddc;
	--sail-purple400: #c96ed0;
	--sail-purple500: #a450b5;
	--sail-purple600: #7b3997;
	--sail-purple700: #5b2b80;
	--sail-purple800: #401d6a;
	--sail-purple900: #2d0f55;
	--sail-violet50: #f8f9fe;
	--sail-violet100: #e6e6fc;
	--sail-violet200: #c7c2ea;
	--sail-violet300: #b0a1e1;
	--sail-violet400: #9c82db;
	--sail-violet500: #8260c3;
	--sail-violet600: #61469b;
	--sail-violet700: #4b3480;
	--sail-violet800: #352465;
	--sail-violet900: #1f184e;
	--shadow--keyline: 0 0 0 1px var(--shadow-keylineColor);
	&.theme {
		&--light {
			--white: #fff;
			--gray50: var(--sail-gray50);
			--gray100: var(--sail-gray100);
			--gray200: var(--sail-gray200);
			--gray300: var(--sail-gray300);
			--gray500: var(--sail-gray500);
			--gray600: var(--sail-gray600);
			--gray700: var(--sail-gray700);
			--gray800: var(--sail-gray800);
			--gray900: var(--sail-gray900);
			--blue50: var(--sail-blue50);
			--blue100: var(--sail-blue100);
			--blue200: var(--sail-blue200);
			--blue300: var(--sail-blue300);
			--blue400: var(--sail-blue400);
			--blue500: var(--sail-blue500);
			--blue600: var(--sail-blue600);
			--blue700: var(--sail-blue700);
			--blue800: var(--sail-blue800);
			--blue900: var(--sail-blue900);
			--cyan50: var(--sail-cyan50);
			--cyan100: var(--sail-cyan100);
			--cyan200: var(--sail-cyan200);
			--cyan300: var(--sail-cyan300);
			--cyan400: var(--sail-cyan400);
			--cyan500: var(--sail-cyan500);
			--cyan600: var(--sail-cyan600);
			--cyan700: var(--sail-cyan700);
			--cyan800: var(--sail-cyan800);
			--cyan900: var(--sail-cyan900);
			--green50: var(--sail-green50);
			--green100: var(--sail-green100);
			--green200: var(--sail-green200);
			--green300: var(--sail-green300);
			--green400: var(--sail-green400);
			--green500: var(--sail-green500);
			--green600: var(--sail-green600);
			--green700: var(--sail-green700);
			--green800: var(--sail-green800);
			--green900: var(--sail-green900);
			--orange50: var(--sail-orange50);
			--orange100: var(--sail-orange100);
			--orange200: var(--sail-orange200);
			--orange300: var(--sail-orange300);
			--orange400: var(--sail-orange400);
			--orange500: var(--sail-orange500);
			--orange600: var(--sail-orange600);
			--orange700: var(--sail-orange700);
			--orange800: var(--sail-orange800);
			--orange900: var(--sail-orange900);
			--violet50: var(--sail-violet50);
			--violet100: var(--sail-violet100);
			--violet200: var(--sail-violet200);
			--violet300: var(--sail-violet300);
			--violet400: var(--sail-violet400);
			--violet500: var(--sail-violet500);
			--violet600: var(--sail-violet600);
			--violet700: var(--sail-violet700);
			--violet800: var(--sail-violet800);
			--violet900: var(--sail-violet900);
			--red50: var(--sail-red50);
			--red100: var(--sail-red100);
			--red200: var(--sail-red200);
			--red300: var(--sail-red300);
			--red400: var(--sail-red400);
			--red500: var(--sail-red500);
			--red600: var(--sail-red600);
			--red700: var(--sail-red700);
			--red800: var(--sail-red800);
			--red900: var(--sail-red900);
			--yellow50: var(--sail-yellow50);
			--yellow100: var(--sail-yellow100);
			--yellow200: var(--sail-yellow200);
			--yellow300: var(--sail-yellow300);
			--yellow400: var(--sail-yellow400);
			--yellow500: var(--sail-yellow500);
			--yellow600: var(--sail-yellow600);
			--yellow700: var(--sail-yellow700);
			--yellow800: var(--sail-yellow800);
			--yellow900: var(--sail-yellow900);
			--shadow-ambientColor: rgba(59,65,94,.1);
			--shadow-keylineColor: rgba(0,0,0,.07);
		}
		&--dark {
			--white: var(--sail-gray900);
			--gray50: var(--sail-gray800);
			--gray100: var(--sail-gray700);
			--gray200: var(--sail-gray600);
			--gray300: var(--sail-gray500);
			--gray500: var(--sail-gray300);
			--gray600: var(--sail-gray200);
			--gray700: var(--sail-gray100);
			--gray800: var(--sail-gray50);
			--gray900: #fff;
			--blue50: var(--sail-gray800);
			--blue100: var(--sail-blue800);
			--blue200: var(--sail-blue700);
			--blue300: var(--sail-blue600);
			--blue400: var(--sail-blue500);
			--blue500: var(--sail-blue400);
			--blue600: var(--sail-blue300);
			--blue700: var(--sail-blue200);
			--blue800: var(--sail-blue100);
			--blue900: var(--sail-blue50);
			--cyan50: var(--sail-cyan900);
			--cyan100: var(--sail-cyan800);
			--cyan200: var(--sail-cyan700);
			--cyan300: var(--sail-cyan600);
			--cyan400: var(--sail-cyan500);
			--cyan500: var(--sail-cyan400);
			--cyan600: var(--sail-cyan300);
			--cyan700: var(--sail-cyan200);
			--cyan800: var(--sail-cyan100);
			--cyan900: var(--sail-cyan50);
			--green50: var(--sail-green900);
			--green100: var(--sail-green800);
			--green200: var(--sail-green700);
			--green300: var(--sail-green600);
			--green400: var(--sail-green500);
			--green500: var(--sail-green400);
			--green600: var(--sail-green300);
			--green700: var(--sail-green200);
			--green800: var(--sail-green100);
			--green900: var(--sail-green50);
			--orange50: var(--sail-orange900);
			--orange100: var(--sail-orange800);
			--orange200: var(--sail-orange700);
			--orange300: var(--sail-orange600);
			--orange400: var(--sail-orange500);
			--orange500: var(--sail-orange400);
			--orange600: var(--sail-orange300);
			--orange700: var(--sail-orange200);
			--orange800: var(--sail-orange100);
			--orange900: var(--sail-orange50);
			--violet50: var(--sail-violet900);
			--violet100: var(--sail-violet800);
			--violet200: var(--sail-violet700);
			--violet300: var(--sail-violet600);
			--violet400: var(--sail-violet500);
			--violet500: var(--sail-violet400);
			--violet600: var(--sail-violet300);
			--violet700: var(--sail-violet200);
			--violet800: var(--sail-violet100);
			--violet900: var(--sail-violet50);
			--red50: var(--sail-red900);
			--red100: var(--sail-red800);
			--red200: var(--sail-red700);
			--red300: var(--sail-red600);
			--red400: var(--sail-red500);
			--red500: var(--sail-red400);
			--red600: var(--sail-red300);
			--red700: var(--sail-red200);
			--red800: var(--sail-red100);
			--red900: var(--sail-red50);
			--yellow50: var(--sail-yellow900);
			--yellow100: var(--sail-yellow800);
			--yellow200: var(--sail-yellow700);
			--yellow300: var(--sail-yellow600);
			--yellow400: var(--sail-yellow500);
			--yellow500: var(--sail-yellow400);
			--yellow600: var(--sail-yellow300);
			--yellow700: var(--sail-yellow200);
			--yellow800: var(--sail-yellow100);
			--yellow900: var(--sail-yellow50);
			--shadow-keylineColor: hsla(0,0%,100%,.15);
			--shadow-ambientColor: rgba(0,0,0,.25);
		}
	}
}

$spacing-unit: 0.8rem;
$transition-time: 200ms;

html {
	// box-sizing: border-box;
	// font-size: 62.5%;
}

*, *:before, *:after {
	// box-sizing: inherit;
}

html, body {
	// width: 100%;
	// height: 100%;
}

body {
	font-size: 1.6rem;
	background: var(--white);
	color: var(--gray900);
	font-family: system-ui;
	transition: all $transition-time ease-out 0s;
	//demo
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
}

button {
	-webkit-tap-highlight-color: transparent;
	&:focus, &:active {
		outline: none;
	}
}

.c-theme {
	$width: $spacing-unit*6;
	margin: $spacing-unit*4;
	border: 0;
	background: transparent;
	cursor: pointer;
	width: $width;
	position: relative;
	padding: 0;
	transition: all $transition-time;
	&__track {
		background: var(--gray100);
		height: $spacing-unit*2;
		width: 100%;
		border-radius: 999px;
		position: absolute;
		right: 0;
		left: 0;
		transition: all $transition-time;
	}
	&__knob {
		$size: $width/2;
		background: var(--white);
		display: flex;
		align-items: center;
		justify-content: center;
		width: $size;
		height: $size;
		border-radius: 50%;
		position: relative;
		box-shadow: var(--shadow--keyline),0 $spacing-unit/4 $spacing-unit/2 0 var(--shadow-ambientColor);
		top: -#{$spacing-unit/2};
		transition: transform $transition-time,background $transition-time;
	}
	&__icon {
		$size: $spacing-unit*2;
		fill: currentColor;
		width: $size;
		height: $size;
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
	}
	&__icon-wrapper {
		position: relative;
		transition: transform $transition-time;
		&--light {
			color: var(--yellow200);
			transform: scaleX(1) scaleY(1) rotate(0deg);
		}
		&--dark {
			color: var(--blue300);
			transform: scaleX(0) scaleY(0) rotate(90deg);
		}
	}
	&--active {
		.c-theme__track {
			background: var(--blue100);
		}
		.c-theme__knob {
			transform: translateX($width/2);
			box-shadow: 0 0 0 1px var(--blue200);
		}
		.c-theme__icon-wrapper {
			&--light {
				color: var(--yellow200);
				transform: scaleX(0) scaleY(0) rotate(90deg);
			}
			&--dark {
				color: var(--blue300);
				transform: scaleX(1) scaleY(1) rotate(0deg);
			}
		}
	}
	&--is-animating {
		.c-theme__icon-wrapper {
			transform: scaleX(0) scaleY(0) rotate(-90deg);
		}
	}
}

//demo
.c-theme--demo {
	transform: scale(2);
}

.c-checkbox {
	display: inline-flex;
	position: absolute;
	top: $spacing-unit*5;
	color: var(--gray500);
	left: 50%;
	transform: translateX(-50%);
	user-select: none;
	align-items: center;
	cursor: pointer;
	transition: all $transition-time;
	&__input {
		margin-right: $spacing-unit;
	}
	&--active, &:hover, &:focus {
		$color: var(--gray100);
		color: inherit;
		background: $color;
		box-shadow: 0px 0px 0px $spacing-unit $color;
	}
}
</style>