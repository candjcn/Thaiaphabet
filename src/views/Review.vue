<template>
  <section class="space-y-5">
    <router-link to="/" class="text-(--color-primary) text-sm">← 返回学习</router-link>
    <h1 class="text-2xl font-bold">复习与错题</h1>
    <div v-if="current" class="rounded-2xl bg-white border border-gray-200 p-6 text-center space-y-5">
      <p class="text-sm text-slate-600">本轮 {{position+1}} / {{queue.length}}</p>
      <p class="thai text-6xl leading-tight text-(--color-primary)">{{current.display}}</p>
      <button @click="audio.speakThai(current.audio)" class="rounded-lg bg-purple-50 text-(--color-primary) px-4 py-2">播放发音</button>
      <p class="text-slate-600">试着读出并回忆含义</p>
      <button v-if="!revealed" @click="revealed=true" class="rounded-xl bg-(--color-primary) text-white py-3 px-6 font-bold">查看答案</button>
      <template v-else>
        <div class="space-y-2"><p v-if="current.name" class="thai text-2xl">{{current.name}}</p><p>{{current.meaning}}</p></div>
        <div class="grid grid-cols-2 gap-3"><button @click="answer(false)" class="bg-amber-50 text-amber-800 border border-amber-200 rounded-xl py-3 font-bold">还需练习</button><button @click="answer(true)" class="bg-green-50 text-green-700 border border-green-200 rounded-xl py-3 font-bold">已掌握</button></div>
      </template>
    </div>
    <div v-else class="rounded-2xl bg-white border border-gray-200 p-6 text-center">
      <p class="text-xl font-bold">{{queue.length?'本轮复习完成':'暂时没有待复习内容'}}</p>
      <p class="text-sm text-slate-600 mt-2">{{queue.length?'下次将按记忆间隔安排复习。':'完成课程后，字母、单词和错题会自动出现在这里。'}}</p>
      <router-link to="/" class="inline-block mt-4 text-(--color-primary) font-semibold">继续学习 →</router-link>
    </div>
  </section>
</template>
<script setup>
import {ref,computed,onUnmounted} from 'vue'
import {lessons} from '../data/lessons.js'
import {displayVowel} from '../data/reference.js'
import {srs} from '../engine/srs.js'
import {audio} from '../engine/audio.js'
const allLetters=new Map(lessons.flatMap(l=>[...l.consonants.map(c=>[c.char,{display:c.char,name:c.fullName,meaning:c.meaning,audio:c.fullName||c.char}]),...l.vowels.map(v=>[v.char,{display:displayVowel(v.char),meaning:v.meaning,audio:v.char}])]))
const allWords=new Map(lessons.flatMap(l=>l.words.map(w=>[w.thai,{display:w.thai,meaning:w.meaning,audio:w.thai}])))
const queue=ref(srs.getDueItems().map(i=>({...i,...(i.type==='word'?allWords.get(i.id):allLetters.get(i.id))})).filter(i=>i.display))
const position=ref(0),revealed=ref(false)
const current=computed(()=>queue.value[position.value])
function answer(ok){if(!current.value)return;audio.stop();if(ok)srs.reviewCorrect(current.value.id);else srs.reviewIncorrect(current.value.id);position.value++;revealed.value=false}
onUnmounted(()=>audio.stop())
</script>
