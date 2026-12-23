<template>
  <section v-if="rule" class="space-y-5">
    <div class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <h2 class="text-xl font-bold">{{rule.title}}</h2>
      <p class="text-slate-600 mt-2">{{rule.intro}}</p>
      <ol class="list-decimal pl-5 space-y-3 mt-5 leading-relaxed">
        <li v-for="point in rule.points" :key="point" class="thai">{{point}}</li>
      </ol>
    </div>
    <div v-if="lesson.id==='L19'" class="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
      <h3 class="font-bold text-lg">五声与三类辅音总表</h3>
      <p class="text-sm text-slate-600 mt-2 mb-4">1 平声 · 2 低声 · 3 降声 · 4 高声 · 5 升声；— 表示常规拼读不使用的组合。</p>
      <div class="overflow-x-auto">
        <table class="min-w-[620px] w-full text-sm text-center">
          <thead class="bg-slate-50"><tr><th class="p-3">辅音类别</th><th>无符号<br>活</th><th v-for="mark in marks" :key="mark" class="thai text-2xl">{{'◌'+mark}}</th><th>无符号<br>短死</th><th>无符号<br>长死</th></tr></thead>
          <tbody><tr v-for="row in toneRows" :key="row[0]" class="border-t border-slate-100"><td v-for="(cell,i) in row" :key="i" class="p-3" :class="i===0?'font-bold':''">{{cell}}</td></tr></tbody>
        </table>
      </div>
      <p class="text-sm mt-4 text-slate-600">下一步综合测试包含 32 道拼读规则题，涵盖这张表、引导辅音、复辅音和实际尾音。</p>
    </div>
    <div class="flex flex-wrap justify-between items-baseline gap-2">
      <h3 class="text-lg font-bold">拼读实例（{{rule.examples.length}}）</h3>
      <p class="text-sm text-slate-600">先按规则判断，再听完整发音。</p>
    </div>
    <div v-if="notice" role="status" class="text-sm text-amber-900 bg-amber-50 p-3 rounded-xl">{{notice}}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <article v-for="(ex,i) in rule.examples" :key="ex.thai+'-'+i" class="rounded-2xl bg-white border border-gray-200 p-4">
        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <span class="thai text-4xl leading-relaxed" :class="classColor(ex.cls)">{{ex.thai}}</span>
            <p v-if="showMeaning" class="text-sm text-slate-600">{{ex.meaning}}</p>
          </div>
          <button @click="play(ex.thai)" class="rounded-lg border border-gray-200 px-3 py-2 text-sm text-(--color-primary) shrink-0" :aria-label="'播放 '+ex.thai">播放发音</button>
        </div>
        <p class="mt-3 thai text-lg text-slate-600 break-words">{{ex.structure}}</p>
        <div class="mt-2 flex flex-wrap gap-2 text-xs">
          <span class="rounded bg-slate-100 px-2 py-1">{{classNames[ex.cls]}}</span>
          <span class="rounded bg-slate-100 px-2 py-1">{{kindNames[ex.kind]}}</span>
          <span class="rounded bg-purple-50 text-purple-700 font-semibold px-2 py-1">{{ex.tone}}（{{toneNames.indexOf(ex.tone)+1}}）</span>
        </div>
        <p class="mt-3 text-sm text-slate-700">{{ex.reason}}</p>
      </article>
    </div>
    <div v-if="!classroom" class="text-center">
      <button class="px-8 py-3 bg-(--color-primary) text-white rounded-xl font-bold" @click="$emit('complete')">继续拼读练习 →</button>
    </div>
  </section>
</template>
<script setup>
import { computed, ref, watch, onUnmounted } from 'vue'
import { ruleLessons, toneNames, classNames, kindNames } from '../data/rules.js'
import { toneRows, classColor } from '../data/reference.js'
import { audio } from '../engine/audio.js'
const props=defineProps({lesson:Object,showMeaning:{type:Boolean,default:true},classroom:Boolean})
defineEmits(['complete'])
const rule=computed(()=>ruleLessons[props.lesson.id])
const marks=['่','้','๊','๋']
const notice=ref('')
function play(thai){
  notice.value=''
  audio.speakPractice(thai,()=>{notice.value='该例词暂时无法播放：设备没有可用的泰语语音，请由老师带读。'})
}
watch(()=>props.lesson.id,()=>{notice.value='';audio.stop()})
onUnmounted(()=>audio.stop())
</script>
