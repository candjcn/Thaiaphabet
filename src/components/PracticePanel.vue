<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 class="font-bold text-lg">单词与短语拼读（{{ words.length }} 项）</h2>
      <span class="text-sm text-slate-500">本课重点 {{ counts.focus }} · 累积复习 {{ counts.review }} ·  老师带读 {{ counts.preview }}</span>
    </div>
    <p v-if="lesson.id==='L1'" class="text-sm text-slate-600">本课补充：ม、น 放在音节末尾时，分别读 /m/、/n/；例如 ตาม、นาน。</p>
    <p v-if="counts.preview" class="text-sm text-slate-600">带读项目包含尚未系统学习的字母、拼写或声调规则，请先听读，不要求独立掌握。</p>
    <div class="flex flex-wrap gap-2" aria-label="选择拼读项目">
      <button v-for="(w,i) in words" :key="w.thai" :aria-pressed="wordIndex===i"
        :aria-label="'第 '+(i+1)+' 项 '+w.thai+'，'+category(w)" @click="select(i)"
        class="practice-chip thai text-xl" :class="[wordIndex===i?'selected':'',w.preview?'preview':w.stage==='review'?'review':'']">
        {{ w.thai }}
      </button>
    </div>
    <div v-if="word" class="rounded-2xl border border-gray-200 bg-white p-4 sm:p-8 text-center">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-5 text-sm">
        <button class="control" :disabled="wordIndex===0" @click="select(wordIndex-1)">← 上一项</button>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="tabular-nums text-slate-600">{{wordIndex+1}} / {{words.length}}</span>
          <span class="rounded-md px-2 py-1 text-xs" :class="word.preview?'bg-amber-50 text-amber-800':word.stage==='review'?'bg-slate-100 text-slate-700':'bg-purple-50 text-purple-700'">{{category(word)}}</span>
        </div>
        <button class="control" :disabled="wordIndex===words.length-1" @click="select(wordIndex+1)">下一项 →</button>
      </div>
      <div class="flex flex-wrap justify-center items-center gap-2 sm:gap-3" aria-label="拼读拆解">
        <template v-for="(group,gi) in word.groups" :key="gi">
          <span v-if="gi" class="text-slate-300 text-3xl" aria-label="分组">·</span>
          <div class="inline-flex flex-wrap justify-center items-center gap-1 sm:gap-2">
            <template v-for="(p,i) in group" :key="i">
              <span v-if="i" class="text-slate-400 text-xl">+</span>
              <span class="thai text-4xl sm:text-5xl text-blue-700 leading-relaxed">{{displayPart(p)}}</span>
            </template>
          </div>
        </template>
        <span class="text-slate-400 text-2xl">=</span>
        <button v-if="revealed" class="thai text-5xl sm:text-6xl text-purple-700 font-semibold leading-relaxed" @click="speak(word.thai)">{{word.thai}}</button>
        <button v-else class="control text-lg" @click="revealed=true">显示拼读结果</button>
      </div>
      <div class="mt-3 min-h-7"><span v-if="revealed && showMeaning" class="text-lg">{{word.meaning}}</span></div>
      <p v-if="word.note && showMeaning" class="text-sm text-amber-800 mt-2">{{word.note}}</p>
      <div class="flex flex-wrap justify-center gap-3 mt-4">
        <button class="primary" @click="revealed=true; speak(word.thai)">播放完整词句</button>
        <button class="control" @click="revealed=!revealed">{{revealed?'隐藏结果':'显示结果'}}</button>
      </div>
      <p class="text-xs text-slate-500 mt-4">按书写顺序拆解；完整读音请听发音。单词保留已有录音优先策略；整句统一采用 Google 语音。</p>
    </div>
    <p v-if="audioMessage" role="status" class="text-sm text-amber-800 bg-amber-50 rounded-xl p-3">{{audioMessage}}</p>
    <div v-if="sentences.length" class="space-y-3">
      <h2 class="font-bold text-lg">常用口语与句子（{{sentences.length}} 句）</h2>
      <div v-for="s in sentences" :key="s.thai" class="rounded-2xl bg-white border border-gray-200 p-5 text-center">
        <p v-if="s.preview" class="text-xs text-amber-800 mb-1">老师带读</p>
        <div class="flex flex-wrap items-center justify-center gap-1" :aria-label="s.thai">
          <button v-for="(w,i) in s.words" :key="i" class="thai text-3xl sm:text-4xl hover:bg-purple-50 rounded-lg px-2 py-2" @click="speak(w,s.thai)">{{w}}</button>
        </div>
        <p v-if="showMeaning" class="text-slate-600 mt-2">{{s.meaning}}</p>
        <p v-if="s.preview && s.note && showMeaning" class="text-xs text-slate-500 mt-1">{{s.note}}</p>
        <button class="control mt-3" @click="speakSentence(s.thai)">播放整句</button>
        <p v-if="audioMessage && lastSentence===s.thai" role="status" class="text-sm text-amber-800 mt-2">{{audioMessage}}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onUnmounted } from 'vue'
import { audio } from '../engine/audio.js'
import { displayPart } from '../data/reference.js'
const props = defineProps({lesson:Object,showMeaning:{type:Boolean,default:true}})
const words=computed(()=>props.lesson.practiceWords)
const sentences=computed(()=>props.lesson.practiceSentences)
const wordIndex=ref(0), revealed=ref(false), audioMessage=ref(''),lastSentence=ref('')
const word=computed(()=>words.value[wordIndex.value])
const counts=computed(()=>({
  focus:words.value.filter(w=>!w.preview&&w.stage==='focus').length,
  review:words.value.filter(w=>!w.preview&&w.stage==='review').length,
  preview:words.value.filter(w=>w.preview).length
}))
function category(w){return w.preview?'老师带读':w.stage==='review'?'累积复习':'本课重点'}
function select(i){if(i<0||i>=words.value.length)return;wordIndex.value=i;revealed.value=false;audioMessage.value='';audio.stop()}
function speak(text,sentence=''){audioMessage.value='';lastSentence.value=sentence;audio.speakPractice(text,()=>{audioMessage.value='音频暂时无法播放，请重试或由老师带读。'})}
function speakSentence(text){audioMessage.value='';lastSentence.value=text;audio.speakSentence(text,()=>{audioMessage.value='整句音频暂时无法播放，请重试或由老师带读。'})}
watch(()=>props.lesson.id,()=>select(0))
onUnmounted(()=>audio.stop())
</script>
<style scoped>
.control,.practice-chip{border:1px solid #dbe2ea;background:white;border-radius:.7rem;padding:.6rem .8rem;font-weight:500;cursor:pointer}
.control:disabled{opacity:.4;cursor:not-allowed}
.control:hover:not(:disabled),.practice-chip:hover{border-color:var(--color-primary);color:var(--color-primary-dark)}
.practice-chip.review{background:#f8fafc;color:#475569}
.practice-chip.preview{background:#fffbeb;border-color:#fde68a;color:#92400e}
.practice-chip.selected{border-color:var(--color-primary);box-shadow:0 0 0 1px var(--color-primary);color:var(--color-primary-dark)}
.primary{background:var(--color-primary);color:white;padding:.65rem 1rem;border-radius:.7rem;font-weight:600}
</style>
