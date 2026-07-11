import gsap from 'gsap'
import type { EffectFn } from '../types'

/** 向左滑動效果 — 單向左移 */
const slideLeft: EffectFn = (targets, { tl, activeIndex, toIndex, slideBoxWidth }) => {
  const els = targets as HTMLElement[]
  const from = els[activeIndex.value!]
  const to = els[toIndex.value!]
  if (!from || !to) {
    return
  }

  tl.value
    .clear()
    .to(from, { x: -slideBoxWidth.value }, 'slide')
    .set(to, { x: slideBoxWidth.value, display: 'block', zIndex: 1 }, 'slide')
    .to(to, { x: 0 }, 'slide')
    .call(() => {
      gsap.set(from, { clearProps: 'x' })
      gsap.set(to, { clearProps: 'x,display,zIndex' })
    })
    .play()
}

export default slideLeft
