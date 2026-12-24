<template>
  <section class="classroom space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div><router-link to="/" class="text-sm text-(--color-primary)">← 学生学习</router-link><h1 class="text-2xl font-bold mt-1">课堂教学</h1></div>
      <router-link to="/reference" class="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium">字母与声调速查</router-link>
    </div>
    <div class="rounded-2xl bg-white border border-gray-200 p-4 space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <button class="control" :disabled="index === 0" @click="selectLesson(index-1)">← 上一课</button>
        <select class="control flex-1 min-w-0" aria-label="选择课程" :value="lesson.id" @change="selectLesson(lessons.findIndex(l=>l.id===$event.target.value))">
          <option v-for="l in lessons" :key="l.id" :value="l.id">{{l.title}}</option>
        </select>
        <button class="control" :disabled="index === lessons.length-1" @click="selectLesson(index+1)">下一课 →</button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-(--color-text-secondary)">{{lesson.subtitle}}</p>
        <div class="flex gap-2 flex-wrap">
          <button class="control" @click="showMeaning=!showMeaning">{{showMeaning?'隐藏中文与名称':'显示中文与名称'}}</button>
          <button class="control" @click="copyLink">{{copied?'已复制':'复制学生课程链接'}}</button>
          <a :href="studentLink" class="control text-(--color-primary)" target="_blank" rel="noopener">学生视角 ↗</a>
        </div>
      </div>
      <div v-if="shareFallback" class="text-sm"><label for="share-url">复制此链接给学生：</label><input id="share-url" class="control w-full mt-1" readonly :value="studentLink" @focus="$event.target.select()" /></div>
    </div>
    <nav aria-label="教学环节" class="grid grid-cols-2 gap-2" :class="tabs.length===5?'sm:grid-cols-5':'sm:grid-cols-4'">
      <button v-for="t in tabs" :key="t.id" type="button" :aria-pressed="step===t.id" @click="switchStep(t.id)" class="rounded-xl px-3 py-3 font-semibold border transition" :class="step===t.id?'bg-(--color-primary) border-(--color-primary) text-white':'bg-white border-gray-200 hover:border-purple-400'">{{t.label}}</button>
    </nav>
    <div v-if="step==='explore'" class="space-y-6">
      <div v-if="lesson.toneExamples?.length" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <button v-for="t in lesson.toneExamples" :key="t.syllable" class="letter-card" :class="{'active':active===t.syllable}" @click="speak(t.syllable)">
          <span class="thai glyph">{{t.syllable}}</span><span v-if="showMeaning" class="font-semibold">{{t.tone}}</span><span v-if="showMeaning" class="text-sm text-slate-600">{{t.description}}</span><span class="text-xs text-(--color-primary)">播放发音</span>
        </button>
      </div>
      <template v-else>
        <div v-if="lesson.consonants.length">
          <p v-if="audioNotice" role="status" class="text-amber-800 bg-amber-50 rounded-lg p-3 mb-3">{{audioNotice}}</p>
          <h2 class="font-bold text-lg mb-3">辅音</h2>
          <p class="text-xs text-slate-500 mb-3">真人录音优先；暂无独立原声的项目标为 Google 合成。来源：<a class="underline" href="https://www.fsi-language-courses.org/thai/courses/dli-thai-solt-course/" target="_blank" rel="noopener">DLI 泰语课程</a>。</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <div v-for="c in lesson.consonants" :key="c.char" class="letter-card" :class="{'active':active===c.char}">
              <button class="w-full flex flex-col items-center gap-1 rounded-lg hover:bg-purple-50" @click="speakLetter(c,'full')">
              <span :class="classColor(c.class)" class="text-sm font-semibold">{{classLabel(c.class)}}</span>
              <span class="thai glyph" :class="classColor(c.class)">{{c.char}}</span>
              <template v-if="showMeaning"><span class="thai text-xl">{{c.fullName}}</span><span class="text-sm text-slate-600">{{c.meaning}}</span><span v-if="c.obsolete" class="text-xs text-slate-500">历史字母 · 识认即可</span></template>
              <span class="text-sm text-(--color-primary)">播放完整名称 · {{letterAudioLabel(c.char,'full')}}</span>
              </button>
              <div class="flex flex-wrap justify-center gap-2 mt-2">
                <button class="control !text-xs" @click="speakLetter(c,'letter')">字母音 · {{letterAudioLabel(c.char,'letter')}}</button>
                <button class="control !text-xs" @click="speakLetter(c,'word')">例词音 · {{letterAudioLabel(c.char,'word')}}</button>
              </div>
            </div>
          </div>
        </div>
        <div v-if="lesson.vowels.length">
          <h2 class="font-bold text-lg mb-3">元音</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <button v-for="v in lesson.vowels" :key="v.char" class="letter-card" :class="{'active':active===v.char}" @click="speak(v.char)">
              <span class="thai glyph text-purple-700">{{displayVowel(v.char)}}</span><span v-if="showMeaning">{{v.meaning}}</span><span class="text-xs text-(--color-primary)">播放发音</span>
            </button>
          </div>
        </div>
        <div v-if="lesson.toneMarks?.length">
          <h2 class="font-bold text-lg mb-3">声调符号</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div v-for="m in lesson.toneMarks" :key="m.char" class="letter-card"><span class="thai glyph">{{'◌'+m.char}}</span><span>{{m.name}}</span><span class="text-sm text-slate-600">{{m.meaning}}</span></div>
          </div>
          <p class="mt-2 text-sm text-slate-600">符号不固定对应同一个声调，还要看辅音类别。</p>
        </div>
      </template>
    </div>
    <StepTrace v-else-if="step==='trace'" :key="lesson.id" :lesson="traceLesson" :classroom="true" @complete="switchStep('rules')" />
    <RulePanel v-else-if="step==='rules'" :lesson="lesson" :show-meaning="showMeaning" classroom />
    <PracticePanel v-else-if="step==='synthesize'" :lesson="lesson" :show-meaning="showMeaning" />
    <div v-else-if="step==='quiz'">
      <div v-if="quizResult" class="rounded-2xl bg-white border border-gray-200 p-8 text-center">
        <p class="text-xl font-bold">课堂测试结果</p><p class="text-4xl my-4">{{quizResult.correctCount}} / {{quizResult.totalCount}}</p>
        <button class="primary" @click="quizResult=null; quizKey++">重新测试</button>
      </div>
      <StepQuiz v-else :key="lesson.id+'-'+quizKey" :lesson="lesson" @complete="quizResult=$event" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { lessons } from '../data/lessons.js'
import { audio } from '../engine/audio.js'
import { letterAudioLabel } from '../data/letterAudio.js'
import { classLabel, classColor, displayVowel } from '../data/reference.js'
import StepTrace from '../components/StepTrace.vue'
import StepQuiz from '../components/StepQuiz.vue'
import PracticePanel from '../components/PracticePanel.vue'
import RulePanel from '../components/RulePanel.vue'
const route=useRoute(), router=useRouter()
const index=computed(()=>Math.max(0,lessons.findIndex(l=>l.id===route.params.id)))
const lesson=computed(()=>lessons[index.value])
const traceLesson=computed(()=>({...lesson.value,consonants:lesson.value.consonants.filter(c=>!c.obsolete)}))
const tabs=computed(()=>[{id:'explore',label:'字母认读'},...(lesson.value.consonants.length?[{id:'trace',label:'书写演示'}]:[]),{id:'rules',label:'拼读规则'},{id:'synthesize',label:'拼读与句子'},{id:'quiz',label:'课堂测试'}])
const step=ref('explore'), showMeaning=ref(true), active=ref('')
const audioNotice=ref('')
const quizResult=ref(null),quizKey=ref(0),copied=ref(false),shareFallback=ref(false)
const studentLink=computed(()=>new URL(router.resolve({name:'Lesson',params:{id:lesson.value.id}}).href,location.href).href)
function selectLesson(i){ if(i>=0&&i<lessons.length){audio.stop();router.push({name:'Classroom',params:{id:lessons[i].id}})} }
function switchStep(id){ audio.stop(); step.value=id; quizResult.value=null; active.value=''; audioNotice.value=''; }
watch(()=>lesson.value.id,()=>{if(!tabs.value.some(t=>t.id===step.value))switchStep('explore');else switchStep(step.value)})
function speak(text,id=text){active.value=id;audio.speakThai(text)}
function speakLetter(c,mode){active.value=c.char;audioNotice.value='';audio.speakLetter(c.char,mode,()=>{audioNotice.value='字母音频暂时无法播放，请重试。'})}
async function copyLink(){try{await navigator.clipboard.writeText(studentLink.value);copied.value=true;shareFallback.value=false}catch{shareFallback.value=true}}
onUnmounted(()=>audio.stop())
</script>
<style scoped>
.control{border:1px solid #dbe2ea;background:white;border-radius:.7rem;padding:.6rem .8rem;font-weight:500;cursor:pointer}
.control:disabled{opacity:.4;cursor:not-allowed}
.control:hover:not(:disabled),.selected{border-color:var(--color-primary);color:var(--color-primary-dark)}
.primary{background:var(--color-primary);color:white;padding:.65rem 1rem;border-radius:.7rem;font-weight:600}
.letter-card{background:white;border:2px solid #e2e8f0;border-radius:1rem;padding:1rem .5rem;display:flex;align-items:center;flex-direction:column;gap:.35rem;min-width:0}
button.letter-card:hover,.letter-card.active{border-color:var(--color-primary);background:#faf9ff}
.glyph{font-size:clamp(3.5rem,8vw,6rem);line-height:1.18}
</style>
