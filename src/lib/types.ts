import type { Ref, ShallowRef, ComponentPublicInstance } from 'vue'

// ─── Slider Item Data ────────────────────────────────────────────────────────

export interface SliderItemData {
  image: string
  small?: string
  delay?: number
  onRedirect?: () => void
}

// ─── Effect Types ────────────────────────────────────────────────────────────

export type EffectType =
  | 'slide'
  | 'slide-left'
  | 'slide-down'
  | 'fade'
  | 'clip'
  | 'align'
  | 'cover'
  | 'waterfall'
  | 'through'

export type SmallDirectionBase = 'left' | 'right' | 'top' | 'bottom'

export type SmallDirectionType =
  | 'random'
  | SmallDirectionBase
  | `${SmallDirectionBase}-${SmallDirectionBase}`

// ─── Block Config ────────────────────────────────────────────────────────────

export interface BlockConfigItem {
  col: number
  row: number
}

export type BlockConfigMap = Partial<Record<EffectType, BlockConfigItem>>

// ─── Effect Function Info ────────────────────────────────────────────────────

export interface SliderBlockInstance extends ComponentPublicInstance {
  $el: HTMLElement
}

export interface EffectInfo {
  tl: ShallowRef<gsap.core.Timeline>
  activeIndex: Ref<number>
  toIndex: Ref<number | null>
  slideBoxWidth: Ref<number>
  slideBoxHeight: Ref<number>
  blocks: {
    col: number
    row: number
    width: number
    height: number
    src: string
    num: number
    hasBlocks: boolean
  }
}

export type EffectFn = (
  targets: HTMLElement[] | SliderBlockInstance[],
  info: EffectInfo
) => void

// ─── Props ──────────────────────────────────────────────────────────────────

export interface GsapSliderProps {
  autoPlay: boolean
  pagination: boolean
  arrows: boolean
  delay: number
  duration: number
  ease: string
  effect: EffectType
  smallDirection: SmallDirectionType
  smallX: number
  smallY: number
  smallOutX: number
  smallOutY: number
}
