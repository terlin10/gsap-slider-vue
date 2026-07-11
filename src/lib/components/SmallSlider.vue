<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import gsap from 'gsap'
import type { SmallDirectionType } from '../types'

type DirectionBase = 'left' | 'right' | 'top' | 'bottom'

const props = defineProps<{
  slider: string[]
  direction: SmallDirectionType
  duration: number
  ease: string
  /** Animation/Slide distance X (px) */
  x: number
  /** Animation/Slide distance Y (px) */
  y: number
  /** Static positioning offset left/X (px) */
  offsetX: number | string
  /** Static positioning offset top/Y (px) */
  offsetY: number | string
  current: number
  toIndex: number | null
}>()

const elImage = ref<HTMLElement[]>([])

const REVERSE: Record<DirectionBase, DirectionBase> = {
  left: 'right',
  right: 'left',
  top: 'bottom',
  bottom: 'top',
}

const DIRECTIONS: DirectionBase[] = ['left', 'right', 'top', 'bottom']

function getRandomDir(index: number): [DirectionBase, DirectionBase] {
  const d = DIRECTIONS[index % 4] ?? 'left'
  return [d, REVERSE[d]]
}

const resultSlider = computed(() =>
  props.slider
    .map((image, index) => {
      let entry: DirectionBase
      let leave: DirectionBase | undefined

      if (props.direction === 'random') {
        const [e, l] = getRandomDir(index)
        entry = e
        leave = l
      } else {
        const parts = props.direction.split('-') as DirectionBase[]
        entry = parts[0] ?? 'left'
        leave = parts[1]
      }
      return { image, index, entry, leave: leave ?? REVERSE[entry] }
    })
    .filter((item) => !!item.image),
)

// ─── Original uses CSS left/top properties (NOT GSAP x/y transforms)
// and CSS opacity (NOT autoAlpha). This is critical:
//   - autoAlpha controls `visibility`, which conflicts with `display:none`
//   - clearProps on `left`/`top`/`opacity` cleanly restores the CSS class state
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Maps animation direction → the CSS property to animate.
 * 'right' → animate `left` with a positive offset (moves in from right).
 * 'bottom' → animate `top` with a positive offset (moves in from below).
 */
const DIR_TO_CSS: Record<DirectionBase, 'left' | 'top'> = {
  left: 'left',
  right: 'left',
  top: 'top',
  bottom: 'top',
}

function getOffset(dir: DirectionBase, axisVal: number): number {
  return ['left', 'top'].includes(dir) ? -axisVal : axisVal
}

function axisVal(dir: DirectionBase): number {
  return ['left', 'right'].includes(dir) ? props.x : props.y
}

// ─── Leave: animate the CURRENT image out, then set display:none and clear styles.
function animateLeave(el: HTMLElement) {
  const dir = el.dataset.leave as DirectionBase
  const cssProp = DIR_TO_CSS[dir]
  const offset = getOffset(dir, axisVal(dir))

  gsap.to(el, {
    [cssProp]: offset,
    opacity: 0,
    zIndex: 1,
    ease: props.ease,
    duration: props.duration / 1000,
    onComplete() {
      // Force display: 'none' immediately on completion to prevent any flashing
      // before Vue reactively removes the .is-active class.
      gsap.set(el, { clearProps: `${cssProp},zIndex,opacity`, display: 'none' })
    },
  })
}

// ─── Enter: animate the NEXT image in.
function animateEnter(el: HTMLElement, delayed = true) {
  const dir = el.dataset.entry as DirectionBase
  const cssProp = DIR_TO_CSS[dir]
  const offset = getOffset(dir, axisVal(dir))

  gsap.from(el, {
    [cssProp]: offset,
    opacity: 0,
    zIndex: 1,
    display: 'block', // Force display: 'block' so it animates cleanly even if .is-active isn't set yet
    ease: props.ease,
    duration: props.duration / 1000,
    delay: delayed ? props.duration / 1000 : 0,
    onComplete() {
      gsap.set(el, { clearProps: `${cssProp},zIndex,opacity,display` })
    },
  })
}

watch(
  () => props.toIndex,
  (idx) => {
    if (idx === null) {
      return
    }
    const leave = elImage.value.find((el) => +el.dataset.index! === props.current) ?? null
    const entry = elImage.value.find((el) => +el.dataset.index! === idx) ?? null
    if (leave) animateLeave(leave)
    if (entry) animateEnter(entry, true)
  },
)

onMounted(() => {
  const first = elImage.value.find((el) => +el.dataset.index! === props.current) ?? null
  if (first) animateEnter(first, false)
})
</script>

<template>
  <div class="slider-small-wrap" :style="{ left: `${offsetX}px`, top: `${offsetY}px` }">
    <img
      v-for="slide in resultSlider"
      :key="slide.index"
      ref="elImage"
      :src="slide.image"
      :class="['slider-sub-image', { 'is-active': slide.index === current }]"
      :data-index="slide.index"
      :data-entry="slide.entry"
      :data-leave="slide.leave"
      alt=""
    />
  </div>
</template>

<style scoped>
.slider-small-wrap {
  position: absolute;
  z-index: 1;
  pointer-events: none;
}

/*
  Images are hidden by default via display:none.
  .is-active (current === slide.index) shows the active image.
  GSAP only animates left/top + opacity — it does NOT touch display.
  After clearProps, CSS class state takes over cleanly on every loop.
*/
.slider-sub-image {
  position: absolute;
  top: 0;
  left: 0;
  display: none;
}

/*
  The active image is relative to naturally size the container wrap,
  preventing container collapse and ensuring correct dimensions.
  Non-active animating images are absolute to prevent stacking layout shifts.
*/
.slider-sub-image.is-active {
  position: relative;
  display: block;
}
</style>
