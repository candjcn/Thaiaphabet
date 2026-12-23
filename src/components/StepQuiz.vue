<template>
  <div class="space-y-6">
    <!-- 进度指示器 -->
    <div class="space-y-2">
      <div class="text-center text-sm text-slate-600">第 {{Math.min(currentQ+1,questions.length)}} / {{questions.length}} 题</div>
      <div class="h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-(--color-primary) transition-all" :style="{width:(questions.length?100*(currentQ+(answered?1:0))/questions.length:0)+'%'}"></div></div>
    </div>

    <!-- 题目区域 -->
    <div v-if="currentQ < questions.length" class="text-center">
      <div class="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
        <!-- 听音选字题 -->
        <template v-if="questions[currentQ].type === 'listen'">
          <p class="text-(--color-text-secondary) mb-4">听音选字：这是哪个字母？</p>
          <button
            @click="playQuestionAudio"
            class="mb-6 w-20 h-20 rounded-full bg-purple-100 text-4xl flex items-center justify-center mx-auto hover:bg-purple-200 transition"
          >
            🔊
          </button>

          <div class="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <button
              v-for="(opt, oi) in questions[currentQ].options"
              :key="oi"
              @click="selectAnswer(oi)"
              :disabled="answered"
              :class="[
                'thai text-4xl p-4 rounded-xl border-2 transition-all',
                !answered
                  ? 'border-gray-200 bg-white hover:border-(--color-primary) hover:bg-purple-50'
                  : oi === questions[currentQ].correctIndex
                    ? 'border-green-500 bg-green-50'
                    : selectedOption === oi
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 bg-gray-50 opacity-50'
              ]"
            >
              {{ opt }}
            </button>
          </div>
        </template>

        <!-- 听音辨调题 -->
        <template v-else-if="questions[currentQ].type === 'tone'">
          <p class="text-(--color-text-secondary) mb-2">听音辨调：这个词是什么声调？</p>
          <div class="thai text-4xl mb-2 text-(--color-primary)">{{ questions[currentQ].word }}</div>
          <button
            @click="playQuestionAudio"
            class="mb-6 w-16 h-16 rounded-full bg-purple-100 text-3xl flex items-center justify-center mx-auto hover:bg-purple-200 transition"
          >
            🔊
          </button>

          <div class="grid grid-cols-1 gap-3 max-w-sm mx-auto">
            <button
              v-for="(opt, oi) in questions[currentQ].options"
              :key="oi"
              @click="selectAnswer(oi)"
              :disabled="answered"
              :class="[
                'p-3 rounded-xl border-2 text-lg transition-all',
                !answered
                  ? 'border-gray-200 bg-white hover:border-(--color-primary) hover:bg-purple-50'
                  : oi === questions[currentQ].correctIndex
                    ? 'border-green-500 bg-green-50'
                    : selectedOption === oi
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 bg-gray-50 opacity-50'
              ]"
            >
              {{ opt }}
            </button>
          </div>
        </template>

        <!-- 拼读规则题 -->
        <template v-else-if="questions[currentQ].type === 'rule'">
          <p class="text-(--color-text-secondary) mb-2">{{questions[currentQ].prompt}}</p>
          <div v-if="questions[currentQ].word" class="thai text-5xl mb-6 text-(--color-primary)">{{ questions[currentQ].word }}</div>

          <div class="grid grid-cols-1 gap-3 max-w-sm mx-auto">
            <button
              v-for="(opt, oi) in questions[currentQ].options"
              :key="oi"
              @click="selectAnswer(oi)"
              :disabled="answered"
              :class="[
                'p-3 rounded-xl border-2 text-base transition-all',
                !answered
                  ? 'border-gray-200 bg-white hover:border-(--color-primary) hover:bg-purple-50'
                  : oi === questions[currentQ].correctIndex
                    ? 'border-green-500 bg-green-50'
                    : selectedOption === oi
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 bg-gray-50 opacity-50'
              ]"
            >
              {{ opt }}
            </button>
          </div>
        </template>

        <!-- 词义选择题 -->
        <template v-else-if="questions[currentQ].type === 'meaning'">
          <p class="text-(--color-text-secondary) mb-2">这个词是什么意思？</p>
          <div class="thai text-5xl mb-6 text-(--color-primary)">{{ questions[currentQ].word }}</div>

          <div class="grid grid-cols-1 gap-3 max-w-sm mx-auto">
            <button
              v-for="(opt, oi) in questions[currentQ].options"
              :key="oi"
              @click="selectAnswer(oi)"
              :disabled="answered"
              :class="[
                'p-3 rounded-xl border-2 text-lg transition-all',
                !answered
                  ? 'border-gray-200 bg-white hover:border-(--color-primary) hover:bg-purple-50'
                  : oi === questions[currentQ].correctIndex
                    ? 'border-green-500 bg-green-50'
                    : selectedOption === oi
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 bg-gray-50 opacity-50'
              ]"
            >
              {{ opt }}
            </button>
          </div>
        </template>

        <!-- 反馈 -->
        <div v-if="answered" class="mt-4">
          <p v-if="answers[currentQ]" class="text-green-600 font-bold text-lg">✅ 正确！</p>
          <p v-else class="text-red-500 font-bold text-lg">❌ 再想想，正确答案已标出</p>
          <p v-if="questions[currentQ].explanation" class="mt-3 bg-slate-50 rounded-lg p-3 text-sm thai text-slate-700">{{questions[currentQ].explanation}}</p>
        </div>
      </div>

      <!-- 下一题 -->
      <button
        v-if="answered"
        @click="nextQuestion"
        class="mt-4 px-8 py-3 bg-(--color-primary) text-white rounded-xl font-bold text-lg hover:bg-(--color-primary-dark) transition"
      >
        {{ currentQ < questions.length - 1 ? '下一题 →' : '查看结果' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { displayVowel } from '../data/reference.js'
import { audio } from '../engine/audio.js'
import { ruleQuestions } from '../data/rules.js'

const props = defineProps({ lesson: Object })
const emit = defineEmits(['complete'])

const questions = ref([])
const currentQ = ref(0)
const answered = ref(false)
const selectedOption = ref(-1)
const answers = ref([])
let playTimer = null
onUnmounted(() => { clearTimeout(playTimer); audio.stop() })

const TONE_NAMES = ['平声', '低声', '降声', '高声', '升声']

onMounted(() => {
  if (props.lesson.consonants.length > 0) {
    props.lesson.consonants.forEach(c => audio.preload(c.fullName || c.char))
  }
  props.lesson.words.forEach(w => audio.preload(w.thai))
  generateQuestions()
  playTimer = setTimeout(playQuestionAudio, 500)
})

function generateQuestions() {
  const qs = []
  const consonants = props.lesson.consonants.filter(c => !c.obsolete)
  const words = props.lesson.words
  const hasTones = words.some(w => w.tone)

  // 听音选字题（每个辅音一题）
  consonants.forEach(c => {
    const options = shuffle([c.char, ...shuffle(consonants.filter(x => x.char !== c.char)).slice(0, 2).map(x=>x.char)])
    qs.push({
      type: 'listen',
      audio: c.fullName || c.char,
      reviewId: c.char, reviewType: 'letter',
      options,
      correctIndex: options.indexOf(c.char),
    })
  })

  // 元音听辨（显示占位符，避免孤立组合符号）
  const vowels = props.lesson.vowels || []
  if (vowels.length > 1) vowels.forEach(v => {
    const options = shuffle([v.char, ...shuffle(vowels.filter(x=>x.char!==v.char)).slice(0,2).map(x=>x.char)])
    qs.push({type:'listen', audio:v.char, reviewId:v.char, reviewType:'letter', options:options.map(displayVowel), correctIndex:options.indexOf(v.char)})
  })

  // 听音辨调题（声调课程专用）
  if (hasTones) {
    words.forEach(w => {
      if (!w.tone) return
      const wrongTones = TONE_NAMES.filter(t => t !== w.tone)
      const options = shuffle([w.tone, ...shuffle(wrongTones).slice(0, 2)])
      qs.push({
        type: 'tone',
        word: w.thai,
        audio: w.thai,
        reviewId: w.thai, reviewType: 'word',
        options,
        correctIndex: options.indexOf(w.tone),
      })
    })
  }

  // 词义选择题（每个词一题）
  const allMeanings = words.map(w => w.meaning)
  words.forEach(w => {
    let wrongMeanings = [...new Set(allMeanings.filter(m => m !== w.meaning))]
    const fallbackMeanings = ['来', '看', '好', '有', '大', '小', '多', '少', '走', '吃']
    while (wrongMeanings.length < 2) {
      const fb = fallbackMeanings.find(m => m !== w.meaning && !wrongMeanings.includes(m))
      if (fb) wrongMeanings.push(fb)
      else break
    }
    const options = shuffle([w.meaning, ...shuffle(wrongMeanings).slice(0, 2)])
    qs.push({
      type: 'meaning',
      word: w.thai,
      reviewId: w.thai, reviewType: 'word',
      options,
      correctIndex: options.indexOf(w.meaning),
    })
  })

  for (const q of ruleQuestions(props.lesson.id)) {
    const options=shuffle(q.options)
    qs.push({...q,type:'rule',options,correctIndex:options.indexOf(q.answer)})
  }
  questions.value = shuffle(qs)
}

function playQuestionAudio() {
  const q = questions.value[currentQ.value]
  if (q?.audio) {
    audio.speakThai(q.audio)
  }
}

function selectAnswer(index) {
  if (answered.value) return
  selectedOption.value = index
  answered.value = true

  const correct = index === questions.value[currentQ.value].correctIndex
  answers.value.push(correct)

  if (correct) {
    audio.playCorrect()
  } else {
    audio.playIncorrect()
  }
}

function nextQuestion() {
  if (currentQ.value < questions.value.length - 1) {
    currentQ.value++
    answered.value = false
    selectedOption.value = -1
    playTimer = setTimeout(playQuestionAudio, 300)
  } else {
    const correctCount = answers.value.filter(Boolean).length
    const missed = questions.value.filter((q,i)=>!answers.value[i] && q.reviewId).map(q=>({id:q.reviewId,type:q.reviewType}))
    emit('complete', { correctCount, totalCount: questions.value.length, missed })
  }
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
</script>
