import WukongData from './data/index.js'

export default {
    paths() {
      return WukongData.categorys.map(v => ({params: {category: v.key}}))
    }
  }