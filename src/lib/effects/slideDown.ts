import gsap from 'gsap'
import type { EffectFn } from '../types'

/** 向下滑動效果 — 單向下移 */
const slideDown: EffectFn = (targets, { tl, activeIndex, toIndex, slideBoxHeight }) => {
  const els = targets as HTMLElement[]
  const from = els[activeIndex.value!]
  const to = els[toIndex.value!]
  if (!from || !to) {
    return
  }

  tl.value
    .clear()
    .to(from, { y: slideBoxHeight.value }, 'slide')
    .set(to, { y: -slideBoxHeight.value, display: 'block', zIndex: 1 }, 'slide')
    .to(to, { y: 0 }, 'slide')
    .call(() => {
      gsap.set(from, { clearProps: 'y' })
      gsap.set(to, { clearProps: 'y,display,zIndex' })
    })
    .play()
}

export default slideDown
