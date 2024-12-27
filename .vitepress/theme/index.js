import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'

import DateFromFormatter from '../../components/DateFromFormatter.vue'
import Me from '../../docs/me/index.vue'
import CupheadBiliVideoIframe from '../../docs/game/cuphead/BiliVideoIframe.vue'
import CupheadAwardBrand from '../../docs/game/cuphead/awards/AwardBrand.vue'
import LongPicCapture from '../../components/LongPicCapture.vue'
// import Goods from '../../docs/sssssgoods/index.vue'

import MyLayout from './MyLayout.vue'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DateFromFormatter', DateFromFormatter)
    app.component('LongPicCapture', LongPicCapture)
    app.component('Me', Me)
    // app.component('Goods', Goods)
    
    app.component('CupheadBiliVideoIframe', CupheadBiliVideoIframe)
    app.component('CupheadAwardBrand', CupheadAwardBrand)
  },
  Layout: MyLayout
}