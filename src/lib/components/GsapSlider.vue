<script setup lang="ts">
import { ref, computed, watch, toRef, useSlots, type VNode } from 'vue'
import { useSlider } from '../composables/useSlider'
import SliderBlock from './SliderBlock.vue'
import SliderPagination from './SliderPagination.vue'
import SliderTimer from './SliderTimer.vue'
import SmallSlider from './SmallSlider.vue'
import type { SliderItemData, EffectType, SmallDirectionType, SliderBlockInstance } from '../types'

// ─── Props ──────────────────────────────────────────────────────────────────

const props = withDefaults(
  defineProps<{
    /** Enable autoPlay */
    autoPlay?: boolean
    /** Show pagination dots */
    pagination?: boolean
    /** Show prev/next arrows */
    arrows?: boolean
    /** Default autoplay delay in ms */
    delay?: number
    /** Animation duration in ms */
    duration?: number
    /** GSAP ease string */
    ease?: string
    /** Transition effect */
    effect?: EffectType
    /** Small image slide direction */
    smallDirection?: SmallDirectionType
    /** Small image static positioning X offset (px) */
    smallX?: number
    /** Small image static positioning Y offset (px) */
    smallY?: number
    /** Small image animation X offset/slide-distance (px) */
    smallOutX?: number
    /** Small image animation Y offset/slide-distance (px) */
    smallOutY?: number
    /**
     * Width of the slider. Accepts any valid CSS value.
     * @default '100%'
     */
    width?: string
    /**
     * Height of the slider. Accepts any valid CSS value.
     * When omitted, height is determined by the first slide image aspect ratio.
     */
    height?: string
  }>(),
  {
    autoPlay: true,
    pagination: true,
    arrows: true,
    delay: 3000,
    duration: 1500,
    ease: 'power2.out',
    effect: 'slide',
    smallDirection: 'random',
    smallX: 0,
    smallY: 0,
    smallOutX: 50,
    smallOutY: 10,
    width: '100%',
    height: undefined,
  },
)

// ─── Emits ──────────────────────────────────────────────────────────────────

const emit = defineEmits<{
  start: [{ from: number; to: number | null }]
  end: [number]
}>()

// ─── Collect slider data from <slider-item> child vnodes ────────────────────

const slots = useSlots()

const sliderData = computed<SliderItemData[]>(() => {
  const defaultSlot = slots.default?.() ?? []
  const items: SliderItemData[] = []

  function extractItems(vnodes: VNode[]) {
    for (const vnode of vnodes) {
      const p = vnode.props as Record<string, unknown> | null
      if (p && typeof p.image === 'string') {
        items.push({
          image: p.image,
          small: typeof p.small === 'string' ? p.small : undefined,
          delay: p.delay != null ? Number(p.delay) : undefined,
          onRedirect: typeof p.onRedirect === 'function' ? (p.onRedirect as () => void) : undefined,
        })
      } else if (Array.isArray(vnode.children)) {
        extractItems(vnode.children as VNode[])
      }
    }
  }

  extractItems(defaultSlot)
  return items
})

// ─── Template refs ──────────────────────────────────────────────────────────

const elSliderWrap = ref<HTMLElement | null>(null)
const elSliderBox = ref<HTMLElement | null>(null)
const elSliderImage = ref<HTMLElement[]>([])
const elBlock = ref<SliderBlockInstance[]>([])

// ─── Composable ─────────────────────────────────────────────────────────────

const {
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
} = useSlider(
  {
    slider: sliderData,
    autoPlay: toRef(props, 'autoPlay'),
    pagination: toRef(props, 'pagination'),
    arrows: toRef(props, 'arrows'),
    delay: toRef(props, 'delay'),
    duration: toRef(props, 'duration'),
    ease: toRef(props, 'ease'),
    effect: toRef(props, 'effect'),
    smallDirection: toRef(props, 'smallDirection'),
    smallX: toRef(props, 'smallOutX'),
    smallY: toRef(props, 'smallOutY'),
  },
  (event, ...args) => {
    if (event === 'start') emit('start', args[0] as { from: number; to: number | null })
    if (event === 'end') emit('end', args[0] as number)
  },
  elSliderWrap,
  elSliderBox,
  elSliderImage,
  elBlock,
)

// ─── Cover-mode background matching for SliderBlock ─────────────────────────
// object-fit: cover scales the image to fill the container proportionally.
// Block background images must replicate this to avoid proportion mismatch.

interface CoverInfo {
  w: number      // rendered cover width
  h: number      // rendered cover height
  offsetX: number  // x offset (negative = image extends left of container)
  offsetY: number  // y offset (negative = image extends above container)
}

const coverInfo = ref<CoverInfo>({
  w: 0, h: 0, offsetX: 0, offsetY: 0,
})

watch(
  () => blocks.src,
  (src) => {
    if (!src) {
      return
    }
    const img = new Image()
    img.onload = () => {
      const cW = slideBoxWidth.value
      const cH = slideBoxHeight.value
      if (!cW || !cH) {
        return
      }
      const scale = Math.max(cW / img.naturalWidth, cH / img.naturalHeight)
      const coverW = img.naturalWidth * scale
      const coverH = img.naturalHeight * scale
      coverInfo.value = {
        w: coverW,
        h: coverH,
        offsetX: (cW - coverW) / 2,
        offsetY: (cH - coverH) / 2,
      }
    }
    img.src = src
  },
  { immediate: true },
)
</script>

<template>
  <div
    ref="elSliderWrap"
    :class="['gsap-slider-wrap', `effect-${effect}`, { 'is-animating': isAnimating }]"
    :style="{ width, height }"
  >
    <!--
      Placeholder image: sits in normal flow to naturally drive the wrap's height
      when no explicit `height` prop is given. Invisible but occupies space.
      Moved OUTSIDE slider-box so the box can be position:absolute inset:0.
    -->
    <img
      v-if="sliderData[0] && !height"
      :src="sliderData[0].image"
      class="gsap-slider-placeholder"
      aria-hidden="true"
      alt=""
    />

    <!-- Box: absolutely fills the wrap in all cases -->
    <div ref="elSliderBox" class="gsap-slider-box">
      <!-- Slide images -->
      <img
        v-for="(slide, index) in sliderData"
        :key="`slide-${index}`"
        ref="elSliderImage"
        :src="slide.image"
        :class="[
          'gsap-slider-image',
          {
            'is-active': index === activeIndex,
            'is-entry': index === toIndex,
            'has-link': !!slide.onRedirect,
          },
        ]"
        :alt="`Slide ${index + 1}`"
        @click="onClick(slide)"
      />

      <!-- Block tiles for clip/waterfall/align/through effects -->
      <SliderBlock
        v-for="(_, index) in blocks.num"
        ref="elBlock"
        :key="`block-${index}`"
        :index="index"
        :src="blocks.src"
        :col="blocks.col"
        :width="blocks.width"
        :height="blocks.height"
        :resource-size="[coverInfo.w || slideBoxWidth, coverInfo.h || slideBoxHeight]"
        :resource-offset="[coverInfo.offsetX, coverInfo.offsetY]"
      />

      <!-- Small overlay image -->
      <SmallSlider
        v-if="hasSmallSlider"
        :slider="smallSlider"
        :direction="smallDirection"
        :duration="transitionDuration"
        :ease="ease"
        :current="activeIndex"
        :x="smallOutX"
        :y="smallOutY"
        :offset-x="smallX"
        :offset-y="smallY"
        :to-index="toIndex"
      />
    </div>

    <!-- Pagination slot -->
    <slot
      name="pagination"
      :current="toIndex === null ? activeIndex : toIndex"
      :set-index="setIndex"
      :total="sliderData.length"
    >
      <SliderPagination
        v-if="pagination"
        v-show="sliderData.length > 1"
        :total="sliderData.length"
        :active-index="toIndex === null ? activeIndex : toIndex"
        @change="setIndex"
      />
    </slot>

    <!-- Arrows slot -->
    <slot
      name="arrows"
      :current="toIndex === null ? activeIndex : toIndex"
      :set-index="setIndex"
      :total="sliderData.length"
    >
      <template v-if="arrows && sliderData.length > 1">
        <button
          class="gsap-slider-arrow gsap-slider-arrow--prev"
          aria-label="Previous slide"
          @click="setIndex(isFirst ? sliderData.length - 1 : activeIndex - 1)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          class="gsap-slider-arrow gsap-slider-arrow--next"
          aria-label="Next slide"
          @click="setIndex(isLast ? 0 : activeIndex + 1)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </template>
    </slot>

    <!-- Timer (renderless) -->
    <SliderTimer
      v-if="autoPlay && sliderData.length > 1"
      :stop="isHover || isAnimating"
      :delay="delayMs"
      @next="setIndex(isLast ? 0 : activeIndex + 1)"
    />
  </div>
</template>

<style scoped>
/* ── Wrap: sized by width/height props (inline style), default 100% wide ── */
.gsap-slider-wrap {
  position: relative;
  min-height: 100px;
}

/*
  Placeholder: in normal flow, invisible, drives wrap height from image
  aspect ratio when no explicit height prop is passed.
*/
.gsap-slider-placeholder {
  display: block;
  width: 100%;
  visibility: hidden;
  pointer-events: none;
}

/*
  Box: always fills the wrap exactly via absolute + inset:0.
  Works whether wrap height comes from the placeholder or an explicit prop.
*/
.gsap-slider-box {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* ── Slide images ───────────────────────────────────────────────────────── */
.gsap-slider-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: none;
}

.gsap-slider-image.is-active {
  display: block;
}

.gsap-slider-image.has-link {
  cursor: pointer;
}

/* ── Arrow buttons ──────────────────────────────────────────────────────── */
.gsap-slider-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.35);
  color: #fff;
  z-index: 2;
  cursor: pointer;
  border: none;
  padding: 6px;
  transition: background-color 0.2s ease;
}

.gsap-slider-arrow:hover {
  background-color: rgba(0, 0, 0, 0.6);
}

.gsap-slider-arrow--prev {
  left: 12px;
}

.gsap-slider-arrow--next {
  right: 12px;
}

.gsap-slider-arrow svg {
  width: 100%;
  height: 100%;
}
</style>
