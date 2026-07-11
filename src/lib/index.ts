import type { App } from 'vue'
import GsapSlider from './components/GsapSlider.vue'
import SliderItem from './components/SliderItem.vue'

export { GsapSlider, SliderItem }

export type * from './types'

// Plugin install
export default {
  install(app: App) {
    app.component('GsapSlider', GsapSlider)
    app.component('SliderItem', SliderItem)
  },
}
