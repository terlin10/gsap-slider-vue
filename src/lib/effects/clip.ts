import gsap from 'gsap'
import type { EffectFn, SliderBlockInstance } from '../types'

/** 切割效果 — 3D 翻轉磁磚 */
const clip: EffectFn = (targets, { tl, slideBoxWidth, slideBoxHeight, blocks }) => {
  const blockInstances = targets as SliderBlockInstance[]
  const doms = blockInstances.map((v) => v.$el)
  const x = (slideBoxWidth.value - blocks.width) / 2
  const y = (slideBoxHeight.value - blocks.height) / 2

  tl.value
    .clear()
    .set(doms, { display: 'block' }, 'slide')
    .from(
      doms,
      {
        force3D: true,
        duration: 0.4,
        stagger: 0.02,
        ease: 'none',
        x,
        y,
        autoAlpha: 0,
        rotationY: 45,
        rotationX: -10,
        scale: 0.2,
        transformOrigin: '0 50% -250px',
      },
      'slide',
    )
    .call(() => {
      gsap.set(doms, { clearProps: 'display' })
    })
    .play()
}

export default clip
