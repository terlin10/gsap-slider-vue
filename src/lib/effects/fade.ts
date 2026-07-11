import gsap from 'gsap'
import type { EffectFn } from '../types'

/** 淡入淡出效果 */
const fade: EffectFn = (targets, { tl, activeIndex, toIndex }) => {
  const els = targets as HTMLElement[]
  const from = els[activeIndex.value!]
  const to = els[toIndex.value!]
  if (!from || !to) {
    return
  }

  tl.value
    .clear()
    .set(from, { zIndex: 1 }, 'slide')
    .to(from, { autoAlpha: 0 }, 'slide')
    .set(to, { display: 'block' }, 'slide')
    .call(() => {
      gsap.set(from, { clearProps: 'autoAlpha,zIndex' })
      gsap.set(to, { clearProps: 'display' })
    })
    .play()
}

export default fade
