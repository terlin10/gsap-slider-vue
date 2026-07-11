import gsap from 'gsap'
import type { EffectFn } from '../types'

/** 輪播效果 — 雙向滑動 */
const slide: EffectFn = (targets, { tl, activeIndex, toIndex, slideBoxWidth }) => {
  const els = targets as HTMLElement[]
  const from = els[activeIndex.value!]
  const to = els[toIndex.value!]
  if (!from || !to) {
    return
  }

  const moveLeft = toIndex.value! > activeIndex.value! ? -slideBoxWidth.value : slideBoxWidth.value

  tl.value
    .clear()
    .to(from, { x: moveLeft }, 'slide')
    .set(to, { x: -moveLeft, display: 'block', zIndex: 1 }, 'slide')
    .to(to, { x: 0 }, 'slide')
    .call(() => {
      gsap.set(from, { clearProps: 'x' })
      gsap.set(to, { clearProps: 'x,display,zIndex' })
    })
    .play()
}

export default slide
