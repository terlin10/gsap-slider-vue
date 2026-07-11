import gsap from 'gsap'
import type { EffectFn, SliderBlockInstance } from '../types'

/** 穿越效果 — 條塊從中間向外擴散 */
const through: EffectFn = (targets, { tl, slideBoxHeight, blocks }) => {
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
        stagger: 0.05,
        y: (slideBoxHeight.value - 10) / 2,
        height: 10,
        autoAlpha: 0,
      },
      'slide',
    )
    .call(() => {
      gsap.set(doms, { clearProps: 'display' })
    })
    .play()
}

export default through
