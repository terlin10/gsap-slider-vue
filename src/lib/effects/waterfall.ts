import gsap from 'gsap'
import type { EffectFn, SliderBlockInstance } from '../types'

/** 瀑布效果 — 條塊從頂部落下 */
const waterfall: EffectFn = (targets, { tl, slideBoxHeight }) => {
  const blockInstances = targets as SliderBlockInstance[]
  const doms = blockInstances.map((v) => v.$el)

  tl.value
    .clear()
    .set(doms, { display: 'block' }, 'slide')
    .from(
      doms,
      {
        duration: 0.4,
        ease: 'expo.inOut',
        stagger: 0.03,
        y: -slideBoxHeight.value,
      },
      'slide',
    )
    .call(() => {
      gsap.set(doms, { clearProps: 'display' })
    })
    .play()
}

export default waterfall
