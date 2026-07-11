import gsap from 'gsap'
import type { EffectFn } from '../types'

/** 覆蓋效果 — 新圖片從右滑入覆蓋 */
const cover: EffectFn = (targets, { tl, activeIndex, toIndex, slideBoxWidth }) => {
  const els = targets as HTMLElement[]
  const from = els[activeIndex.value!]
  const to = els[toIndex.value!]
  if (!from || !to) {
    return
  }

  tl.value
    .clear()
    .set(to, { x: slideBoxWidth.value, display: 'block', zIndex: 1 }, 'slide')
    .to(to, { x: 0 }, 'slide')
    .call(() => {
      gsap.set(from, { clearProps: 'x' })
      gsap.set(to, { clearProps: 'x,display,zIndex' })
    })
    .play()
}

export default cover
