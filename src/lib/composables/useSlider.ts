import {
  ref,
  shallowRef,
  computed,
  reactive,
  watch,
  onBeforeUnmount,
  type Ref,
  type ShallowRef,
} from 'vue'
import gsap from 'gsap'
import { useElementSize, useElementHover, useSwipe } from '@vueuse/core'
import blockConfig from '../blockConfig'
import slide from '../effects/slide'
import slideLeft from '../effects/slideLeft'
import slideDown from '../effects/slideDown'
import fade from '../effects/fade'
import clip from '../effects/clip'
import align from '../effects/align'
import cover from '../effects/cover'
import waterfall from '../effects/waterfall'
import through from '../effects/through'
import type { SliderItemData, EffectType, SliderBlockInstance } from '../types'

interface UseSliderOptions {
  slider: Ref<SliderItemData[]>
  autoPlay: Ref<boolean>
  delay: Ref<number>
  duration: Ref<number>
  ease: Ref<string>
  effect: Ref<EffectType>
  smallDirection: Ref<string>
  smallX: Ref<number>
  smallY: Ref<number>
  pagination: Ref<boolean>
  arrows: Ref<boolean>
}

export function useSlider(
  opts: UseSliderOptions,
  emit: (event: 'start' | 'end', ...args: unknown[]) => void,
  elSliderWrap: Ref<HTMLElement | null>,
  elSliderBox: Ref<HTMLElement | null>,
  elSliderImage: Ref<HTMLElement[]>,
  elBlock: Ref<SliderBlockInstance[]>,
) {
  const activeIndex = ref(0)
  const toIndex = ref<number | null>(null)
  const isAnimating = ref(false)

  const curSlide = computed(() => opts.slider.value[activeIndex.value] ?? ({} as SliderItemData))
  const nextSlide = computed(() => opts.slider.value[toIndex.value ?? 0] ?? ({} as SliderItemData))
  const smallSlider = computed(() => opts.slider.value.map((i) => i.small ?? ''))
  const hasSmallSlider = computed(() => smallSlider.value.some(Boolean))
  const delayMs = computed(() => curSlide.value.delay ?? opts.delay.value)
  const isLast = computed(() => activeIndex.value === opts.slider.value.length - 1)
  const isFirst = computed(() => activeIndex.value === 0)

  const { width: slideBoxWidth, height: slideBoxHeight } = useElementSize(elSliderBox)
  const isHover = useElementHover(elSliderWrap)
  const { isSwiping, direction } = useSwipe(elSliderBox)

  const hasBlocks = computed(() => !!blockConfig[opts.effect.value as EffectType])
  const col = computed(() => blockConfig[opts.effect.value as EffectType]?.col ?? 0)
  const row = computed(() => blockConfig[opts.effect.value as EffectType]?.row ?? 0)

  const blocks = reactive({
    hasBlocks,
    col,
    row,
    width: computed(() => (col.value ? slideBoxWidth.value / col.value : 0)),
    height: computed(() => (row.value ? slideBoxHeight.value / row.value : 0)),
    src: computed(() => nextSlide.value.image ?? ''),
    num: computed(() => (hasBlocks.value ? col.value * row.value : 0)),
  })

  // ⚠️ Must use shallowRef — regular ref() deeply proxies the object,
  // which corrupts GSAP Timeline's internal getters/setters.
  const tl: ShallowRef<gsap.core.Timeline> = shallowRef(
    gsap.timeline({
      paused: true,
      defaults: {
        duration: opts.duration.value / 1000,
        ease: opts.ease.value,
      },
      onStart: () => {
        isAnimating.value = true
        emit('start', { from: activeIndex.value, to: toIndex.value })
      },
      onComplete: () => {
        isAnimating.value = false
        activeIndex.value = toIndex.value!
        toIndex.value = null
        emit('end', activeIndex.value)
      },
    }),
  )

  const transitionDuration = ref(opts.duration.value)

  const effectMap: Record<string, typeof slide> = {
    slide,
    'slide-left': slideLeft,
    'slide-down': slideDown,
    fade,
    clip,
    align,
    cover,
    waterfall,
    through,
  }

  const effectFn = computed(() => effectMap[opts.effect.value] ?? slide)

  function setIndex(index: number) {
    if (isAnimating.value || index === activeIndex.value) {
      return
    }
    if (opts.slider.value.length <= 1) {
      return
    }

    toIndex.value = index

    // ⚠️ Must be a plain object — reactive() auto-unwraps refs,
    // which would cause tl.value / activeIndex.value etc. to be undefined
    // inside effect functions.
    const info = {
      tl,
      activeIndex,
      toIndex,
      slideBoxWidth,
      slideBoxHeight,
      blocks,
    }

    if (blocks.hasBlocks) {
      effectFn.value(elBlock.value, info)
    } else {
      effectFn.value(elSliderImage.value, info)
    }

    // Capture the actual duration of the generated timeline
    transitionDuration.value = tl.value.duration() * 1000
  }

  function onClick(slide: SliderItemData) {
    slide.onRedirect?.()
  }

  watch(isSwiping, (val, old) => {
    if (opts.slider.value.length <= 1) {
      return
    }
    if (!val && old && direction.value) {
      const dirStr = String(direction.value).toLowerCase()
      if (dirStr === 'left') {
        setIndex(isLast.value ? 0 : activeIndex.value + 1)
      } else if (dirStr === 'right') {
        setIndex(isFirst.value ? opts.slider.value.length - 1 : activeIndex.value - 1)
      }
    }
  })

  onBeforeUnmount(() => {
    tl.value.kill()
  })

  return {
    activeIndex,
    toIndex,
    isAnimating,
    isHover,
    isFirst,
    isLast,
    delayMs,
    blocks,
    smallSlider,
    hasSmallSlider,
    setIndex,
    onClick,
    slideBoxWidth,
    slideBoxHeight,
    transitionDuration,
  }
}
