<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps<{
  stop: boolean
  delay: number
}>()

const emit = defineEmits<{
  next: []
}>()

const timer = ref<ReturnType<typeof setTimeout> | null>(null)

function clearTimer() {
  if (timer.value !== null) {
    clearTimeout(timer.value)
    timer.value = null
  }
}

function scheduleNext() {
  clearTimer()
  timer.value = setTimeout(() => emit('next'), props.delay)
}

watch(
  () => props.stop,
  (isStop) => {
    if (isStop) {
      clearTimer()
    } else {
      scheduleNext()
    }
  },
  { immediate: true },
)

onBeforeUnmount(clearTimer)
</script>

<template><!-- renderless timer component --></template>
