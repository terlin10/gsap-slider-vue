<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  index: number
  col: number
  src: string
  width: number
  height: number
  /** Cover-adjusted full image size [w, h] to match object-fit: cover */
  resourceSize: [number, number]
  /** Cover offset [offsetX, offsetY] — how the cover image is shifted from top-left */
  resourceOffset: [number, number]
}>()

const blockX = computed(() => (props.index % props.col) * props.width)
const blockY = computed(() => Math.floor(props.index / props.col) * props.height)

const blockStyle = computed(() => {
  const base = {
    left: `${blockX.value}px`,
    top: `${blockY.value}px`,
    width: `${props.width}px`,
    height: `${props.height}px`,
  }

  if (props.src) {
    // backgroundPosition must cancel out both the cover offset and the block's
    // own position within the container so each tile shows the correct portion.
    const bgX = props.resourceOffset[0] - blockX.value
    const bgY = props.resourceOffset[1] - blockY.value
    return {
      ...base,
      backgroundImage: `url(${props.src})`,
      backgroundPosition: `${bgX}px ${bgY}px`,
      backgroundSize: `${props.resourceSize[0]}px ${props.resourceSize[1]}px`,
    }
  }

  return base
})
</script>

<template>
  <div class="slider-block" :style="blockStyle" />
</template>

<style scoped>
.slider-block {
  display: none;
  position: absolute;
  background-repeat: no-repeat;
  z-index: 1;
}
</style>
