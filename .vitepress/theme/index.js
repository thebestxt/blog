import DefaultTheme from 'vitepress/theme'

import DateFromFormatter from '../../components/DateFromFormatter.vue'
import Me from '../../docs/me/index.vue'
import PhotoLibrary from '../../docs/photo/library/index.vue'
import CupheadBiliVideoIframe from '../../docs/game/cuphead/BiliVideoIframe.vue'
import CupheadAwardBrand from '../../docs/game/cuphead/awards/AwardBrand.vue'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DateFromFormatter', DateFromFormatter)
    app.component('Me', Me)
    app.component('PhotoLibrary', PhotoLibrary)
    app.component('CupheadBiliVideoIframe', CupheadBiliVideoIframe)
    app.component('CupheadAwardBrand', CupheadAwardBrand)
  }
}