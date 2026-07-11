<script setup lang="ts">
import { ref, computed } from 'vue'
import GsapSlider from './lib/components/GsapSlider.vue'
import SliderItem from './lib/components/SliderItem.vue'
import type { EffectType, SmallDirectionType } from './lib/types'

// ─── Demo images (using Unsplash for reliable placeholders) ──────────────────

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    small: '/img/thumb1.jpg',
  },
  {
    image: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=1200&q=80',
    small: '/img/thumb2.jpg',
  },
  {
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
    small: '/img/thumb3.jpg',
  },
  {
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
    small: '/img/thumb4.jpg',
  },
]

// ─── Config state ────────────────────────────────────────────────────────────

const effect = ref<EffectType>('slide')
const autoPlay = ref(true)
const pagination = ref(true)
const arrows = ref(true)
const delay = ref(3000)
const duration = ref(1000)
const ease = ref('power2.out')
const smallDirection = ref<SmallDirectionType>('random')
const smallX = ref(20) // default positioning offset
const smallY = ref(20) // default positioning offset
const smallOutX = ref(50) // animation offset
const smallOutY = ref(10) // animation offset
const useSmallSlider = ref(true)

// Force re-mount when effect changes (GSAP timeline must reset)
const sliderKey = ref(0)
function applyEffect(val: EffectType) {
  effect.value = val
  sliderKey.value++
}

const effects: EffectType[] = [
  'slide', 'slide-left', 'slide-down', 'fade',
  'clip', 'align', 'cover', 'waterfall', 'through',
]

const easeOptions = [
  'power1.out', 'power2.out', 'power3.out', 'power4.out',
  'power2.inOut', 'expo.out', 'expo.inOut',
  'back.out(1.7)', 'elastic.out(1, 0.3)', 'none',
]

const smallDirs: SmallDirectionType[] = [
  'random', 'left', 'right', 'top', 'bottom',
  'left-right', 'right-left', 'top-bottom', 'bottom-top',
]

// ─── Code preview ────────────────────────────────────────────────────────────

const codePreview = computed(() => {
  const props: string[] = []
  if (effect.value !== 'slide') props.push(`effect="${effect.value}"`)
  if (!autoPlay.value) props.push(`:auto-play="false"`)
  if (!pagination.value) props.push(`:pagination="false"`)
  if (!arrows.value) props.push(`:arrows="false"`)
  if (delay.value !== 3000) props.push(`:delay="${delay.value}"`)
  if (duration.value !== 1000) props.push(`:duration="${duration.value}"`)
  if (ease.value !== 'power2.out') props.push(`ease="${ease.value}"`)
  if (useSmallSlider.value) {
    if (smallDirection.value !== 'random') props.push(`small-direction="${smallDirection.value}"`)
    if (smallX.value !== 0) props.push(`:small-x="${smallX.value}"`)
    if (smallY.value !== 0) props.push(`:small-y="${smallY.value}"`)
    if (smallOutX.value !== 50) props.push(`:small-out-x="${smallOutX.value}"`)
    if (smallOutY.value !== 10) props.push(`:small-out-y="${smallOutY.value}"`)
  }

  const propsStr = props.length ? '\n  ' + props.join('\n  ') + '\n' : ''
  const smallAttr = useSmallSlider.value ? ' small="/img/thumb1.jpg"' : ''

  return `<gsap-slider${propsStr}>
  <slider-item image="/img/slide1.jpg"${smallAttr} />
  <slider-item image="/img/slide2.jpg"${useSmallSlider.value ? ' small="/img/thumb2.jpg"' : ''} />
  <slider-item image="/img/slide3.jpg"${useSmallSlider.value ? ' small="/img/thumb3.jpg"' : ''} />
  <slider-item image="/img/slide4.jpg"${useSmallSlider.value ? ' small="/img/thumb4.jpg"' : ''} />
</gsap-slider>`
})

// ─── Copy to clipboard ───────────────────────────────────────────────────────

const copied = ref(false)
async function copyCode() {
  await navigator.clipboard.writeText(codePreview.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

// ─── Event log ───────────────────────────────────────────────────────────────

const eventLog = ref<string[]>([])
function onStart(e: { from: number; to: number | null }) {
  eventLog.value.unshift(`▶ start  from: ${e.from} → to: ${e.to}`)
  if (eventLog.value.length > 6) eventLog.value.pop()
}
function onEnd(index: number) {
  eventLog.value.unshift(`✔ end    active: ${index}`)
  if (eventLog.value.length > 6) eventLog.value.pop()
}
</script>

<template>
  <div class="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
    <!-- ── Header ──────────────────────────────────────────────── -->
    <header class="border-b border-[var(--color-border)] px-8 py-5">
      <div class="max-w-7xl mx-auto flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
          <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"/>
          </svg>
        </div>
        <div>
          <h1 class="text-lg font-semibold leading-none">gsap-slider-vue</h1>
          <p class="text-[var(--color-muted)] text-xs mt-0.5">GSAP powered Vue 3 carousel component</p>
        </div>
        <div class="ml-auto flex gap-2">
          <span class="text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface-2)] text-[var(--color-muted)] font-mono">v0.1.0</span>
          <span class="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-mono">Vue 3</span>
          <span class="text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 font-mono">GSAP</span>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-8 py-10 grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8">

      <!-- ── Left: Slider Preview ────────────────────────────── -->
      <div class="flex flex-col gap-6">
        <!-- Preview card -->
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
          <div class="flex items-center gap-2 px-5 py-3 border-b border-[var(--color-border)]">
            <div class="w-3 h-3 rounded-full bg-red-500/70" />
            <div class="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div class="w-3 h-3 rounded-full bg-green-500/70" />
            <span class="ml-2 text-xs text-[var(--color-muted)] font-mono">Preview</span>
            <span class="ml-auto text-xs px-2 py-0.5 rounded bg-[var(--color-surface-2)] text-indigo-400 font-mono">
              effect: {{ effect }}
            </span>
          </div>
          <div class="p-6">
            <div class="w-full rounded-xl overflow-hidden shadow-2xl">
              <GsapSlider
                :key="sliderKey"
                height="420px"
                :auto-play="autoPlay"
                :pagination="pagination"
                :arrows="arrows"
                :delay="delay"
                :duration="duration"
                :ease="ease"
                :effect="effect"
                :small-direction="smallDirection"
                :small-x="smallX"
                :small-y="smallY"
                :small-out-x="smallOutX"
                :small-out-y="smallOutY"
                @start="onStart"
                @end="onEnd"
              >
                <SliderItem
                  v-for="(slide, i) in slides"
                  :key="i"
                  :image="slide.image"
                  :small="useSmallSlider ? slide.small : undefined"
                />
              </GsapSlider>
            </div>
          </div>
        </div>

        <!-- Effect grid -->
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5">
          <h2 class="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-4">
            Transition Effect
          </h2>
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
            <button
              v-for="fx in effects"
              :key="fx"
              :class="[
                'rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 border',
                effect === fx
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300'
                  : 'bg-[var(--color-surface-2)] border-transparent text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-border)]',
              ]"
              @click="applyEffect(fx)"
            >
              {{ fx }}
            </button>
          </div>
        </div>

        <!-- Event log -->
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5">
          <h2 class="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-3">
            Event Log
          </h2>
          <div class="font-mono text-xs space-y-1 min-h-[80px]">
            <p
              v-for="(log, i) in eventLog"
              :key="i"
              :class="['transition-opacity', i === 0 ? 'text-indigo-300' : 'text-[var(--color-muted)]']"
            >
              {{ log }}
            </p>
            <p v-if="!eventLog.length" class="text-[var(--color-muted)] italic">
              Waiting for events…
            </p>
          </div>
        </div>

        <!-- Code preview -->
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
          <div class="flex items-center px-5 py-3 border-b border-[var(--color-border)]">
            <span class="text-sm font-semibold">Component Code</span>
            <button
              class="ml-auto flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors"
              :class="copied
                ? 'bg-green-500/20 text-green-400'
                : 'bg-[var(--color-surface-2)] text-[var(--color-muted)] hover:text-[var(--color-text)]'"
              @click="copyCode"
            >
              <svg v-if="!copied" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <svg v-else class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ copied ? 'Copied!' : 'Copy' }}
            </button>
          </div>
          <pre class="p-5 overflow-x-auto text-xs leading-relaxed font-mono text-indigo-200 bg-[#0d0d18]"><code>{{ codePreview }}</code></pre>
        </div>
      </div>

      <!-- ── Right: Control Panel ────────────────────────────── -->
      <aside class="flex flex-col gap-5">
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sticky top-6">
          <h2 class="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-5">
            Control Panel
          </h2>

          <div class="space-y-5">

            <!-- Toggles -->
            <div class="space-y-3">
              <label class="flex items-center justify-between cursor-pointer" for="toggle-autoplay">
                <span class="text-sm">Auto Play</span>
                <button
                  id="toggle-autoplay"
                  role="switch"
                  :aria-checked="autoPlay"
                  :class="['relative w-10 h-5 rounded-full transition-colors', autoPlay ? 'bg-indigo-500' : 'bg-[var(--color-surface-2)]']"
                  @click="autoPlay = !autoPlay"
                >
                  <span :class="['absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform', autoPlay ? 'translate-x-5' : '']" />
                </button>
              </label>
              <label class="flex items-center justify-between cursor-pointer" for="toggle-pagination">
                <span class="text-sm">Pagination</span>
                <button
                  id="toggle-pagination"
                  role="switch"
                  :aria-checked="pagination"
                  :class="['relative w-10 h-5 rounded-full transition-colors', pagination ? 'bg-indigo-500' : 'bg-[var(--color-surface-2)]']"
                  @click="pagination = !pagination"
                >
                  <span :class="['absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform', pagination ? 'translate-x-5' : '']" />
                </button>
              </label>
              <label class="flex items-center justify-between cursor-pointer" for="toggle-arrows">
                <span class="text-sm">Arrows</span>
                <button
                  id="toggle-arrows"
                  role="switch"
                  :aria-checked="arrows"
                  :class="['relative w-10 h-5 rounded-full transition-colors', arrows ? 'bg-indigo-500' : 'bg-[var(--color-surface-2)]']"
                  @click="arrows = !arrows"
                >
                  <span :class="['absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform', arrows ? 'translate-x-5' : '']" />
                </button>
              </label>
              <label class="flex items-center justify-between cursor-pointer" for="toggle-small-image">
                <span class="text-sm">Small Image Overlay</span>
                <button
                  id="toggle-small-image"
                  role="switch"
                  :aria-checked="useSmallSlider"
                  :class="['relative w-10 h-5 rounded-full transition-colors', useSmallSlider ? 'bg-indigo-500' : 'bg-[var(--color-surface-2)]']"
                  @click="useSmallSlider = !useSmallSlider"
                >
                  <span :class="['absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform', useSmallSlider ? 'translate-x-5' : '']" />
                </button>
              </label>
            </div>

            <hr class="border-[var(--color-border)]" />

            <!-- Delay -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-delay">
                <span>Delay</span>
                <span class="font-mono text-indigo-400">{{ delay }}ms</span>
              </label>
              <input
                id="range-delay"
                v-model.number="delay"
                type="range"
                min="500"
                max="8000"
                step="500"
                class="w-full accent-indigo-500"
              />
            </div>

            <!-- Duration -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-duration">
                <span>Duration</span>
                <span class="font-mono text-indigo-400">{{ duration }}ms</span>
              </label>
              <input
                id="range-duration"
                v-model.number="duration"
                type="range"
                min="200"
                max="3000"
                step="100"
                class="w-full accent-indigo-500"
              />
            </div>

            <!-- Ease -->
            <div>
              <label class="text-sm mb-2 block" for="select-ease">Ease</label>
              <select
                id="select-ease"
                v-model="ease"
                class="w-full bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm font-mono text-[var(--color-text)] focus:outline-none focus:border-indigo-500"
              >
                <option v-for="e in easeOptions" :key="e" :value="e">{{ e }}</option>
              </select>
            </div>

            <hr class="border-[var(--color-border)]" />

            <!-- Small direction -->
            <div>
              <label class="text-sm mb-2 block" for="select-small-dir">Small Direction</label>
              <select
                id="select-small-dir"
                v-model="smallDirection"
                class="w-full bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm font-mono text-[var(--color-text)] focus:outline-none focus:border-indigo-500"
              >
                <option v-for="d in smallDirs" :key="d" :value="d">{{ d }}</option>
              </select>
            </div>

            <!-- Small X Positioning -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-small-x">
                <span>Small static X (position)</span>
                <span class="font-mono text-indigo-400">{{ smallX }}px</span>
              </label>
              <input
                id="range-small-x"
                v-model.number="smallX"
                type="range"
                min="0"
                max="200"
                step="5"
                class="w-full accent-indigo-500"
              />
            </div>

            <!-- Small Y Positioning -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-small-y">
                <span>Small static Y (position)</span>
                <span class="font-mono text-indigo-400">{{ smallY }}px</span>
              </label>
              <input
                id="range-small-y"
                v-model.number="smallY"
                type="range"
                min="0"
                max="200"
                step="5"
                class="w-full accent-indigo-500"
              />
            </div>

            <!-- Small Out X Animation Distance -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-small-out-x">
                <span>Small Anim X (distance)</span>
                <span class="font-mono text-indigo-400">{{ smallOutX }}px</span>
              </label>
              <input
                id="range-small-out-x"
                v-model.number="smallOutX"
                type="range"
                min="0"
                max="200"
                step="5"
                class="w-full accent-indigo-500"
              />
            </div>

            <!-- Small Out Y Animation Distance -->
            <div>
              <label class="flex justify-between text-sm mb-2" for="range-small-out-y">
                <span>Small Anim Y (distance)</span>
                <span class="font-mono text-indigo-400">{{ smallOutY }}px</span>
              </label>
              <input
                id="range-small-out-y"
                v-model.number="smallOutY"
                type="range"
                min="0"
                max="200"
                step="5"
                class="w-full accent-indigo-500"
              />
            </div>

          </div>
        </div>

        <!-- Props reference table -->
        <div class="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5">
          <h2 class="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-4">
            Props Reference
          </h2>
          <div class="space-y-2 text-xs font-mono">
            <div v-for="row in [
              ['effect', 'EffectType', 'slide'],
              ['auto-play', 'boolean', 'true'],
              ['pagination', 'boolean', 'true'],
              ['arrows', 'boolean', 'true'],
              ['delay', 'number (ms)', '3000'],
              ['duration', 'number (ms)', '1500'],
              ['ease', 'string', 'power2.out'],
              ['small-direction', 'SmallDirectionType', 'random'],
              ['small-x', 'number (px)', '0'],
              ['small-y', 'number (px)', '0'],
              ['small-out-x', 'number (px)', '50'],
              ['small-out-y', 'number (px)', '10'],
            ]" :key="row[0]" class="flex gap-2 items-baseline">
              <span class="text-indigo-400 shrink-0">{{ row[0] }}</span>
              <span class="text-[var(--color-muted)] shrink-0">{{ row[1] }}</span>
              <span class="text-green-400 ml-auto shrink-0">= {{ row[2] }}</span>
            </div>
          </div>
        </div>
      </aside>

    </div>
  </div>
</template>
