<script setup lang="ts">
import { ref } from 'vue'
import { useElementSize } from '@vueuse/core'

const props = defineProps<{
  total: number
  activeIndex: number
}>()

const emit = defineEmits<{
  change: [index: number]
}>()

const elPagination = ref<HTMLElement | null>(null)
const { width: paginationWidth } = useElementSize(elPagination)
</script>

<template>
  <div
    ref="elPagination"
    class="slider-pagination"
    :style="{ left: '50%', marginLeft: `-${paginationWidth / 2}px` }"
  >
    <button
      v-for="(_, index) in total"
      :key="`pagination-${index}`"
      :class="['slider-pagination-item', { 'is-active': index === activeIndex }]"
      :aria-label="`Go to slide ${index + 1}`"
      @click="emit('change', index)"
    />
  </div>
</template>

<style scoped>
.slider-pagination {
  position: absolute;
  bottom: 10px;
  z-index: 1;
  max-width: calc(100% - 100px);
  padding: 6px 8px;
  border-radius: 11px;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  gap: 8px;
}

.slider-pagination-item {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: hsla(0, 0%, 100%, 0.3);
  transition: background-color 0.6s ease;
  cursor: pointer;
  border: none;
  padding: 0;
  flex-shrink: 0;
}

.slider-pagination-item.is-active {
  background-color: #fff;
}
</style>
