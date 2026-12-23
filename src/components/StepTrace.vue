<template>
  <div class="space-y-6">
    <!-- 字母选择 -->
    <div class="flex flex-wrap justify-center gap-2 sm:gap-4">
      <button
        v-for="(c, i) in props.lesson.consonants"
        :key="c.char"
        @click="currentLetterIndex = i"
        :class="[
          'thai text-3xl px-4 py-2 rounded-xl border-2 transition-all',
          currentLetterIndex === i
            ? 'border-(--color-primary) bg-purple-50 shadow-md'
            : traced.has(i)
              ? 'border-green-300 bg-green-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
        ]"
      >
        {{ c.char }}
        <span v-if="traced.has(i)" class="text-sm ml-1">✓</span>
      </button>
    </div>

    <!-- 手写字形与动画共享同一轨迹，用户手写层独立保留 -->
    <div class="relative mx-auto bg-white rounded-2xl border-2 border-gray-200 overflow-hidden"
      style="width: min(320px, 100%); aspect-ratio: 1;">
      <svg v-if="glyph" :key="currentLetter.char" :viewBox="viewBox"
        class="absolute inset-0 w-full h-full pointer-events-none"
        fill="none" stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true">
        <g :opacity="showGuide || demoVisible ? 1 : 0">
          <path v-for="(segment, i) in glyph.segments" :key="'guide-' + i"
            :ref="el => setPathRef(i, el)" :d="segment.d"
            stroke="#d1d5db" stroke-width="0.27" />
        </g>
        <g v-if="demoVisible">
          <path v-for="(segment, i) in glyph.segments" :key="'demo-' + i"
            :d="segment.d" stroke="#6C63FF" stroke-width="0.27"
            pathLength="1" :stroke-dasharray="fractions[i] >= 1 ? 'none' : 1"
            :stroke-dashoffset="1 - (fractions[i] || 0)"
            :visibility="fractions[i] > 0 ? 'visible' : 'hidden'" />
        </g>
        <circle v-if="marker && (demoVisible || showGuide)"
          :cx="marker.x" :cy="marker.y" r="0.115"
          :fill="demoVisible ? '#F59E0B' : '#059669'" stroke="#fff" stroke-width="0.035" />
      </svg>
      <div v-else-if="showGuide" class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span class="thai select-none opacity-15" style="font-size: 14rem; line-height: 1;">{{ currentLetter.char }}</span>
      </div>
      <canvas ref="canvasRef" width="320" height="320"
        class="absolute inset-0 w-full h-full cursor-crosshair"
        :style="{ opacity: demoVisible ? 0 : 1, touchAction: 'none' }"
        aria-label="字母手写练习区"
        @pointerdown="startDraw" @pointermove="draw" @pointerup="endDraw"
        @pointercancel="endDraw" @lostpointercapture="endDraw"></canvas>
    </div>

    <div class="text-center text-sm text-gray-500" role="status">{{ statusText }}</div>

    <!-- 工具栏 -->
    <div class="flex justify-center gap-2 flex-wrap">
      <button v-if="glyph" @click="toggleDemo" :disabled="!ready"
        class="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 disabled:opacity-50 transition">
        {{ demoState === 'playing' ? '⏸ 暂停' : demoState === 'paused' ? '▶ 继续播放' : demoState === 'finished' ? '↻ 重播笔顺' : '▶ 播放笔顺' }}
      </button>
      <button v-if="demoVisible && demoState !== 'finished'" @click="playDemo"
        class="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition">
        ↻ 从头播放
      </button>
      <button v-if="demoVisible" @click="stopDemo"
        class="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition">
        返回书写
      </button>
      <button @click="clearCanvas" class="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition">
        🗑️ 清除重写
      </button>
      <button @click="showGuide = !showGuide" :disabled="demoVisible"
        class="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 disabled:opacity-50 transition">
        {{ showGuide ? '👁️ 隐藏引导' : '👁️‍🗨️ 显示引导' }}
      </button>
    </div>
    <p class="text-center text-xs text-gray-400">
      笔顺数据：<a class="underline" href="https://github.com/KamaruSama/thai-stroke-engine" target="_blank" rel="noopener noreferrer">Khemmanat Nontasorn (Kamaru) / LikeZara</a>
      · <a class="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
    </p>

    <!-- 标记已练习 + 继续 -->
    <div v-if="!classroom" class="text-center space-y-3">
      <button
        v-if="!classroom && !traced.has(currentLetterIndex)"
        @click="markTraced"
        class="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition"
      >
        ✓ 练习完毕
      </button>
      <div>
        <button
          @click="$emit('complete')"
          :disabled="traced.size < props.lesson.consonants.length"
          :class="[
            'px-8 py-3 rounded-xl font-bold text-lg transition-all',
            traced.size >= props.lesson.consonants.length
              ? 'bg-(--color-primary) text-white hover:bg-(--color-primary-dark) shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          ]"
        >
          {{ traced.size >= props.lesson.consonants.length ? '继续 →' : `还有 ${props.lesson.consonants.length - traced.size} 个未练习` }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { strokePaths } from '../data/strokePaths.js'

const props = defineProps({ lesson: Object, classroom: Boolean })
defineEmits(['complete'])

const canvasRef = ref(null)
const currentLetterIndex = ref(0)
const showGuide = ref(true)
const traced = ref(new Set())
const currentLetter = computed(() => props.lesson.consonants[currentLetterIndex.value])
const glyph = computed(() => strokePaths[currentLetter.value?.char])
const viewBox = computed(() => {
  const b = glyph.value?.bbox
  if (!b) return '0 0 6 6'
  const size = Math.max(b.maxX - b.minX, b.maxY - b.minY) + 1.4
  return `${(b.minX + b.maxX - size) / 2} ${(b.minY + b.maxY - size) / 2} ${size} ${size}`
})

const SIZE = 320
let ctx = null
let pointerId = null
let lastPos = null
let lastWidth = 4
const MIN_WIDTH = 2
const MAX_WIDTH = 10

// 动画单独渲染，不覆盖或擦除学生已经写过的笔迹。
const demoState = ref('idle')
const demoVisible = computed(() => demoState.value !== 'idle')
const ready = ref(false)
const fractions = ref([])
const marker = ref(null)
const penIndex = ref(1)
const lifting = ref(false)
const penCount = computed(() => glyph.value?.segments.filter(s => s.lift).length || 0)
const statusText = computed(() => {
  if (!glyph.value) return '此字母暂时没有笔顺数据，可以自由书写。'
  if (demoState.value === 'finished') return '笔顺演示完成 · 点击重播，或直接在方框内书写'
  if (demoVisible.value) {
    const phase = lifting.value ? '提笔，准备下一笔' : `第 ${penIndex.value} 笔 / 共 ${penCount.value} 笔`
    return demoState.value === 'paused' ? `已暂停 · ${phase}` : phase
  }
  return showGuide.value ? '绿色圆点是起笔位置 · 跟着引导书写' : '不看引导，试着默写这个字母'
})

let pathRefs = []
let timeline = []
let totalDuration = 0
let elapsed = 0
let lastFrame = null
let animationId = null
let preparation = 0

function setPathRef(index, el) {
  if (el) pathRefs[index] = el
}

async function prepareGlyph() {
  const version = ++preparation
  ready.value = false
  await nextTick()
  if (version !== preparation || !glyph.value) return
  const segments = glyph.value.segments
  timeline = []
  totalDuration = 0
  let pen = 0
  for (let i = 0; i < segments.length; i++) {
    const path = pathRefs[i]
    if (!path || path.getAttribute('d') !== segments[i].d) return
    const length = path.getTotalLength()
    if (!Number.isFinite(length) || length <= 0) return
    if (segments[i].lift) {
      pen++
      // 第一次落笔前、后续提笔时留出观察时间。
      const pause = i === 0 ? 450 : 600
      timeline.push({ index: i, pen, lifting: i !== 0, start: totalDuration, duration: pause, length, hold: true })
      totalDuration += pause
    }
    // 按轨迹的真实长度确定时长，长笔画自然更久。
    const duration = Math.max(130, length * 215)
    timeline.push({ index: i, pen, lifting: false, start: totalDuration, duration, length, hold: false })
    totalDuration += duration
  }
  fractions.value = segments.map(() => 0)
  setStartMarker()
  ready.value = true
}

function point(index, length) {
  const p = pathRefs[index]?.getPointAtLength(length)
  return p ? { x: p.x, y: p.y } : null
}

function setStartMarker() {
  marker.value = glyph.value && pathRefs[0] ? point(0, 0) : null
}

function renderDemo() {
  const frame = timeline.find(item => elapsed < item.start + item.duration)
  if (!frame) {
    fractions.value = glyph.value.segments.map(() => 1)
    marker.value = null
    demoState.value = 'finished'
    lifting.value = false
    return
  }
  const progress = frame.hold ? 0 : Math.max(0, Math.min(1, (elapsed - frame.start) / frame.duration))
  fractions.value = glyph.value.segments.map((_, i) => i < frame.index ? 1 : i === frame.index ? progress : 0)
  penIndex.value = frame.pen
  lifting.value = frame.lifting
  marker.value = frame.lifting ? null : point(frame.index, frame.length * progress)
}

function tick(timestamp) {
  if (demoState.value !== 'playing') return
  if (lastFrame !== null) elapsed += Math.min(timestamp - lastFrame, 100)
  lastFrame = timestamp
  renderDemo()
  animationId = demoState.value === 'playing' ? requestAnimationFrame(tick) : null
}

function cancelFrame() {
  if (animationId !== null) cancelAnimationFrame(animationId)
  animationId = null
  lastFrame = null
}

function playDemo() {
  if (!ready.value) return
  endDraw()
  cancelFrame()
  elapsed = 0
  demoState.value = 'playing'
  renderDemo()
  animationId = requestAnimationFrame(tick)
}

function toggleDemo() {
  if (demoState.value === 'playing') {
    cancelFrame()
    demoState.value = 'paused'
  } else if (demoState.value === 'paused') {
    demoState.value = 'playing'
    animationId = requestAnimationFrame(tick)
  } else {
    playDemo()
  }
}

function stopDemo() {
  cancelFrame()
  elapsed = 0
  demoState.value = 'idle'
  fractions.value = []
  lifting.value = false
  penIndex.value = 1
  setStartMarker()
}

onMounted(() => {
  ctx = canvasRef.value.getContext('2d')
  setupCanvas()
  prepareGlyph()
})

watch(() => currentLetter.value?.char, () => {
  stopDemo()
  endDraw()
  clearCanvas()
  prepareGlyph()
})
watch(() => props.lesson, () => {
  currentLetterIndex.value = 0
  traced.value = new Set()
  clearCanvas()
})

onBeforeUnmount(() => {
  ++preparation
  cancelFrame()
  endDraw()
})

function setupCanvas() {
  if (!ctx) return
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = '#6C63FF'
  ctx.fillStyle = '#6C63FF'
}

function getPos(e) {
  const rect = canvasRef.value.getBoundingClientRect()
  return {
    x: (e.clientX - rect.left) * (SIZE / rect.width),
    y: (e.clientY - rect.top) * (SIZE / rect.height),
  }
}

function getWidth(e) {
  if (e.pressure && e.pressure > 0 && e.pressure < 1) {
    return MIN_WIDTH + e.pressure * (MAX_WIDTH - MIN_WIDTH)
  }
  if (e.pointerType === 'touch' && e.width > 1) {
    const normalized = Math.max(0, Math.min(1, (e.width - 10) / 50))
    return MIN_WIDTH + normalized * (MAX_WIDTH - MIN_WIDTH)
  }
  return 4
}

function startDraw(e) {
  if (!ctx || pointerId !== null || e.button !== 0) return
  if (demoVisible.value) stopDemo()
  pointerId = e.pointerId
  canvasRef.value.setPointerCapture?.(pointerId)
  lastPos = getPos(e)
  lastWidth = getWidth(e)
  ctx.beginPath()
  ctx.arc(lastPos.x, lastPos.y, lastWidth / 2, 0, Math.PI * 2)
  ctx.fill()
  e.preventDefault()
}

function draw(e) {
  if (pointerId !== e.pointerId || !lastPos) return
  const pos = getPos(e)
  const width = lastWidth * 0.6 + getWidth(e) * 0.4
  ctx.beginPath()
  ctx.lineWidth = width
  ctx.moveTo(lastPos.x, lastPos.y)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  lastPos = pos
  lastWidth = width
  e.preventDefault()
}

function endDraw(e) {
  if (pointerId === null || (e && e.pointerId !== pointerId)) return
  if (canvasRef.value?.hasPointerCapture?.(pointerId)) {
    canvasRef.value.releasePointerCapture(pointerId)
  }
  pointerId = null
  lastPos = null
}

function clearCanvas() {
  stopDemo()
  endDraw()
  if (!ctx) return
  ctx.clearRect(0, 0, SIZE, SIZE)
  setupCanvas()
}

function markTraced() {
  traced.value.add(currentLetterIndex.value)
  clearCanvas()
  for (let i = 0; i < props.lesson.consonants.length; i++) {
    if (!traced.value.has(i)) {
      currentLetterIndex.value = i
      return
    }
  }
}
</script>
