<script setup lang="ts">
/**
 * SliderItem — a slot-based content container for GsapSlider.
 *
 * Usage:
 *   <gsap-slider>
 *     <slider-item image="/img1.jpg" small="/thumb1.jpg" :delay="4000" />
 *     <slider-item image="/img2.jpg" />
 *   </gsap-slider>
 */

const props = defineProps<{
  /** Path to the main slide image */
  image: string
  /** Path to a small/thumbnail image for the SmallSlider overlay (optional) */
  small?: string
  /** Per-slide autoplay delay override in ms (optional) */
  delay?: number
}>()

const emit = defineEmits<{
  /** Fired when the slide is clicked (if no onRedirect provided) */
  click: []
}>()

defineExpose({ image: props.image, small: props.small, delay: props.delay })
</script>

<template>
  <!-- This component is renderless; GsapSlider reads its props via vnodes -->
  <slot />
</template>
