<template>
  <section class="space-y-5" aria-labelledby="spelling-rules-title">
    <div class="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 space-y-4">
      <h2 id="spelling-rules-title" class="text-lg font-bold">完整声调拼读规则</h2>
      <p class="text-sm text-slate-600">先判断声母类别，再看声调符号；无符号时，判断元音长短和实际尾音。</p>
      <div class="grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="泰语五声编号">
        <div v-for="t in toneLegend" :key="t.number" class="rounded-lg text-center py-2 px-1 bg-slate-50 border border-slate-100">
          <div class="font-bold text-lg text-(--color-primary)">{{t.number}}</div>
          <div class="text-sm font-medium">{{t.name}}</div>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div class="rounded-xl bg-emerald-50 p-3 text-sm">
          <h3 class="font-semibold text-emerald-800 mb-1">活音节 <span class="thai font-normal">คำเป็น</span></h3>
          <p>长元音无尾音、特殊元音（<span class="thai">{{specialVowels.join('、')}}</span>），或任何元音加活尾音。</p>
          <p class="mt-1">活尾音（图中“清尾”）：/m n ŋ j w/</p>
        </div>
        <div class="rounded-xl bg-amber-50 p-3 text-sm">
          <h3 class="font-semibold text-amber-800 mb-1">死音节 <span class="thai font-normal">คำตาย</span></h3>
          <p>短元音直接结束，或任何元音加死尾音。</p>
          <p class="mt-1">死尾音（图中“浊尾”）：/p t k/</p>
        </div>
      </div>
      <p class="text-xs text-slate-500">这里沿用教学图中的“清尾、浊尾”记忆叫法；它们分别对应活尾音、死尾音，不是语音学中清音与浊音的定义。特殊元音本身带有活尾音。</p>
    </div>

    <p class="text-sm text-slate-600">点击例词试听。优先使用本地音频，缺少录音时使用设备泰语语音。</p>
    <div v-if="audioNotice" role="status" class="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{{audioNotice}}</div>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
      <article v-for="group in spellingRuleGroups" :key="group.cls" class="rounded-2xl overflow-hidden border border-gray-200 bg-white">
        <header class="px-4 py-3 border-b border-gray-200 lg:min-h-[112px]" :class="classBackground[group.cls]">
          <h3 class="text-lg font-bold" :class="classColor(group.cls)">{{group.name}}</h3>
          <p class="thai text-lg mt-1 leading-relaxed" :class="classColor(group.cls)">{{consonants.filter(c=>c.class===group.cls&&!c.obsolete).map(c=>c.char).join(' ')}}</p>
        </header>
        <h4 class="px-4 pt-3 pb-2 font-bold text-sm text-slate-500">没有声调符号</h4>
        <div v-for="item in group.unmarked" :key="item.id" class="px-4 py-2.5 border-t border-slate-100">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-medium">{{item.label}}</span>
            <span class="shrink-0 text-sm font-bold text-(--color-primary)">= {{item.number}} {{item.tone}}</span>
          </div>
          <button type="button" class="example-button" @click="play(item.example.thai)" :aria-label="'播放 '+item.example.thai+' '+item.example.meaning">
            <span class="thai text-xl leading-normal font-medium">{{item.example.thai}}</span><span class="text-xs text-slate-600">{{item.example.meaning}}</span><span class="text-xs text-(--color-primary)" aria-hidden="true">▶</span>
          </button>
        </div>
        <h4 class="px-4 pt-4 pb-2 font-bold text-sm text-slate-500 bg-slate-50 border-t border-gray-200">有声调符号</h4>
        <div v-for="item in group.marked" :key="item.id" class="px-4 py-2.5 border-t border-slate-100 min-h-[78px]">
          <div class="flex items-center justify-between gap-2">
            <span class="flex items-center gap-2"><span class="thai text-xl leading-tight">{{'◌'+item.mark}}</span><span class="thai text-sm text-slate-600">{{item.name}}</span></span>
            <span v-if="item.tone" class="shrink-0 font-bold text-sm text-(--color-primary)">= {{item.number}} {{item.tone}}</span>
            <span v-else class="shrink-0 text-xs text-slate-400">— 常规不用</span>
          </div>
          <button v-if="item.example" type="button" class="example-button" @click="play(item.example.thai)" :aria-label="'播放 '+item.example.thai+' '+item.example.meaning">
            <span class="thai text-xl leading-normal font-medium">{{item.example.thai}}</span><span class="text-xs text-slate-600">{{item.example.meaning}}</span><span class="text-xs text-(--color-primary)" aria-hidden="true">▶</span>
          </button>
        </div>
      </article>
    </div>

    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200">
      <h3 class="font-bold text-lg mb-1">尾辅音归类表</h3>
      <p class="text-sm text-slate-600 mb-3">同一个字母在声母和词尾时的读音可能不同；声调取决于实际收尾的声音。</p>
      <div class="grid gap-3 md:grid-cols-2">
        <div v-for="section in finalGroups" :key="section.name" class="rounded-xl border border-gray-200 overflow-hidden">
          <h4 class="px-3 py-2 font-semibold text-sm" :class="section.style">{{section.name}}</h4>
          <div v-for="final in section.items" :key="final.sound" class="grid grid-cols-[3rem_1fr] gap-2 px-3 py-2.5 items-baseline border-t border-gray-100">
            <div class="font-medium">{{final.sound}}</div>
            <div class="thai text-lg leading-relaxed break-words">{{final.letters}} <span class="text-xs text-slate-500">（{{final.name}}）</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200">
      <h3 class="font-bold text-lg mb-1">遇到引导辅音、复辅音怎么办？</h3>
      <p class="text-sm text-slate-600 mb-3">先找有效声母，再套用上面的规则表。</p>
      <div class="grid gap-3 md:grid-cols-3">
        <div v-for="item in leadingExamples" :key="item.thai" class="rounded-xl border border-gray-200 p-3">
          <button type="button" class="example-button !mt-0" @click="play(item.thai)" :aria-label="'播放 '+item.thai">
            <span class="thai text-2xl font-medium">{{item.thai}}</span><span class="text-sm text-(--color-primary)">{{toneNumber(item.tone)}} {{item.tone}} ▶</span>
          </button>
          <p class="text-sm mt-2">{{item.rule}}</p>
        </div>
      </div>
      <p class="text-xs text-slate-500 mt-3">本页覆盖常规单音节拼读与常见引导、真复辅音规则。外来词、假复辅音、多音节词、特殊拼写等会有例外，需结合词典和实际读音。</p>
      <router-link to="/classroom/L19" class="inline-block mt-3 text-sm text-(--color-primary) font-medium">综合复习与测试 →</router-link>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { audio } from '../engine/audio.js'
import { consonants, classColor } from '../data/reference.js'
import { toneLegend, toneNumber, spellingRuleGroups, specialVowels, liveFinals, deadFinals, leadingExamples } from '../data/toneReference.js'
const audioNotice = ref('')
const classBackground = {mid:'bg-emerald-50',high:'bg-red-50',low:'bg-blue-50'}
const finalGroups = [
  {name:'活尾音（清尾）',items:liveFinals,style:'bg-emerald-50 text-emerald-800'},
  {name:'死尾音（浊尾）',items:deadFinals,style:'bg-amber-50 text-amber-800'},
]
function play(text){
  audioNotice.value=''
  audio.speakPractice(text,()=>{audioNotice.value='此词暂无可播放的录音，请检查设备是否安装泰语语音。'})
}
</script>
<style scoped>
.example-button{display:inline-flex;align-items:center;gap:.45rem;margin-top:.3rem;padding:.05rem .45rem;border:1px solid #e2e8f0;border-radius:.45rem;background:#f8fafc;text-align:left;cursor:pointer;max-width:100%;flex-wrap:wrap}
.example-button:hover,.example-button:focus-visible{border-color:var(--color-primary);background:#f5f3ff}
</style>
