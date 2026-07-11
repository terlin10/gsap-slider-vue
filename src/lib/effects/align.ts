import gsap from 'gsap'
import type { EffectFn, SliderBlockInstance } from '../types'

/** 對齊效果 — 條塊從右飛入並對齊 */
const align: EffectFn = (targets, { tl, slideBoxWidth, slideBoxHeight, blocks }) => {
  const blockInstances = targets as SliderBlockInstance[]
  const doms = blockInstances.map((v) => v.$el)

  tl.value
    .clear()
    .set(doms, { display: 'block' }, 'slide')
    .from(
      doms,
      {
        force3D: true,
        duration: 0.4,
        ease: 'expo.inOut',
        stagger: 0.1,
        delay: 0.02,
        x: slideBoxWidth.value - blocks.width,
        y: (slideBoxHeight.value - blocks.height) / 2,
        height: slideBoxHeight.value / 2,
      },
      'slide',
    )
    .call(() => {
      gsap.set(doms, { clearProps: 'display' })
    })
    .play()
}

export default align
