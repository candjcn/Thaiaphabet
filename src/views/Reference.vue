<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between flex-wrap gap-3">
      <h1 class="text-2xl font-bold">泰语字母与声调速查</h1><router-link to="/classroom/L1" class="text-(--color-primary)">返回课堂 →</router-link>
    </div>
    <nav class="grid grid-cols-3 gap-2" aria-label="速查分类">
      <button v-for="t in tabs" :key="t.id" :aria-pressed="tab===t.id" @click="selectTab(t.id)" class="rounded-xl py-3 font-bold border" :class="tab===t.id?'bg-(--color-primary) border-(--color-primary) text-white':'bg-white border-gray-200'">{{t.label}}</button>
    </nav>
    <p v-if="audioNotice" role="status" class="text-amber-800 text-sm">{{audioNotice}}</p>
    <template v-if="tab==='consonants'">
      <p class="text-sm text-slate-600">44 个字母，包含 2 个现代泰语已废用的字母（ฃ、ฅ）。点击字母听完整名称，也可以分开听字母和例词。真人录音来自 <a class="underline" href="https://www.fsi-language-courses.org/thai/courses/dli-thai-solt-course/" target="_blank" rel="noopener">DLI 泰语课程</a>；暂无独立原声的项目标为 Google 合成。</p>
      <div class="flex flex-wrap gap-2">
        <button v-for="f in filters" :key="f.id" :aria-pressed="filter===f.id" @click="filter=f.id" class="border rounded-lg px-3 py-2 text-sm" :class="filter===f.id?'bg-purple-100 border-purple-400':'bg-white border-gray-200'">{{f.label}}</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        <div v-for="c in filtered" :key="c.char" class="bg-white border border-gray-200 rounded-xl p-2 text-center min-w-0">
          <button class="w-full flex flex-col items-center gap-1 hover:bg-slate-50 rounded-lg py-2" @click="playLetter(c,'full')">
            <span class="thai text-5xl leading-tight" :class="classColor(c.class)">{{c.char}}</span>
            <span class="thai text-base">{{c.fullName}}</span>
            <span class="text-xs text-slate-600">{{c.meaning}}</span>
            <span v-if="c.obsolete" class="text-xs text-slate-500">已废用</span>
            <span class="text-xs text-(--color-primary)">完整名称 · {{letterAudioLabel(c.char,'full')}}</span>
          </button>
          <div class="flex flex-wrap items-center justify-center gap-1 my-2">
            <button class="rounded border border-gray-200 px-2 py-1 text-xs" @click="playLetter(c,'letter')">字母音 · {{letterAudioLabel(c.char,'letter')}}</button>
            <button class="rounded border border-gray-200 px-2 py-1 text-xs" @click="playLetter(c,'word')">例词音 · {{letterAudioLabel(c.char,'word')}}</button>
          </div>
          <router-link :to="'/classroom/'+c.lessonId" class="text-xs text-(--color-primary)">所在课程</router-link>
        </div>
      </div>
    </template>
    <template v-else-if="tab==='vowels'">
      <p class="text-sm text-slate-600">以 อ 作为辅音占位示例。各元音在带尾音时可能改变书写形式。点击试听 Google 独立合成音频。</p>
      <div class="rounded-2xl bg-white border border-gray-200 overflow-hidden">
        <table class="w-full text-center"><thead class="bg-slate-50 text-sm"><tr><th class="p-3">短元音</th><th class="p-3">长元音</th><th class="p-3">音质（IPA）</th></tr></thead>
        <tbody><tr v-for="([s,l,si,li],i) in vowelPairs" :key="s" class="border-t border-gray-100">
          <td class="p-2"><button class="thai text-3xl px-2 py-2 rounded-lg hover:bg-purple-50" @click="playReference(s)">{{s}}</button></td>
          <td class="p-2"><button class="thai text-3xl px-2 py-2 rounded-lg hover:bg-purple-50" @click="playReference(l)">{{l}}</button></td>
          <td class="text-sm text-slate-600">/{{si}}/ · /{{li}}/<span v-if="i>=9" class="block text-xs">复合元音</span></td>
        </tr></tbody></table>
      </div>
      <h2 class="text-lg font-bold">其他常见及历史元音形式</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button v-for="([v,p]) in extraVowels" :key="v" class="flex flex-col items-center bg-white rounded-xl border border-gray-200 p-4 hover:bg-purple-50" @click="playReference(v)"><span class="thai text-4xl">{{v}}</span><span class="text-sm mt-2 text-slate-600">{{p}}</span></button>
      </div>
      <p class="text-xs text-slate-500">传统教材中的元音形式计数与现代语音学的元音音位计数不同；此表按教学常见书写形式分组。</p>
    </template>
    <template v-else>
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <button v-for="t in tones" :key="t.syllable" class="bg-white rounded-xl border border-gray-200 p-4 hover:bg-purple-50 flex flex-col items-center gap-1" @click="playReference(t.syllable)"><span class="thai text-4xl">{{t.syllable}}</span><b>{{t.tone}}</b><span class="thai text-sm text-slate-500">{{t.toneNameThai}}</span></button>
      </div>
      <p class="text-xs text-slate-500">五个声调示例均使用 Google 独立合成音频。</p>
      <ToneReference />
      <div class="bg-white border border-gray-200 rounded-2xl p-4">
        <h2 class="font-bold text-lg mb-3">声调快速对照表</h2>
        <p class="text-sm text-slate-600 mb-3">活音节的常见声调符号规则；无符号的死音节需区分元音长短。</p>
        <div class="overflow-x-auto"><table class="w-full min-w-[600px] text-center text-sm"><thead><tr class="bg-slate-50"><th class="p-3">辅音类别</th><th>无符号<br>活</th><th class="thai text-xl">◌่</th><th class="thai text-xl">◌้</th><th class="thai text-xl">◌๊</th><th class="thai text-xl">◌๋</th><th>无符号<br>死（短）</th><th>无符号<br>死（长）</th></tr></thead><tbody><tr v-for="r in toneRows" :key="r[0]" class="border-t border-gray-100"><td v-for="(cell,i) in r" :key="i" class="p-3" :class="i===0?'font-semibold':''">{{cell}}</td></tr></tbody></table></div>
        <p class="mt-3 text-sm text-slate-600">活音节：以长元音或 /m n ŋ j w/ 结尾。死音节：以 /p t k/ 结尾，或以短元音直接结束。这里展示基本规则，不涵盖引导辅音、复合辅音或外来词的所有特殊情况。</p>
      </div>
    </template>
    <p class="text-xs text-slate-500">教学规则参考：<a href="https://www.thaiarc.tu.ac.th/thai/thindex.htm" target="_blank" rel="noopener" class="underline">泰国法政大学 ThaiARC</a></p>
  </section>
</template>
<script setup>
import {computed,ref,onUnmounted,watch} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {consonants,classColor,vowelPairs,extraVowels,toneRows} from '../data/reference.js'
import {lessons} from '../data/lessons.js'
import {audio} from '../engine/audio.js'
import { letterAudioLabel } from '../data/letterAudio.js'
import ToneReference from '../components/ToneReference.vue'
const tabs=[{id:'consonants',label:'44 个辅音'},{id:'vowels',label:'元音'},{id:'tones',label:'声调与拼读规则'}]
const filters=[{id:'all',label:'全部 44'},{id:'mid',label:'中辅音 9'},{id:'high',label:'高辅音 11'},{id:'low',label:'低辅音 24'}]
const audioNotice=ref('')
function playLetter(c,mode){audioNotice.value='';audio.speakLetter(c.char,mode,()=>{audioNotice.value='字母音频暂时无法播放，请重试。'})}
function playReference(text){audioNotice.value='';audio.speakReference(text,()=>{audioNotice.value='Google 音频暂时无法播放，请重试。'})}
const route=useRoute(),router=useRouter()
const validTab=()=>tabs.some(t=>t.id===route.query.tab)?route.query.tab:'consonants'
const tab=ref(validTab()),filter=ref('all')
function selectTab(id){
  audio.stop();audioNotice.value='';tab.value=id
  router.replace({query:{...route.query,tab:id}})
}
watch(()=>route.query.tab,()=>{tab.value=validTab();audio.stop()})
const filtered=computed(()=>consonants.filter(c=>filter.value==='all'||c.class===filter.value))
const tones=lessons.find(l=>l.id==='L16').toneExamples
onUnmounted(()=>audio.stop())
</script>
