// Build a reproducible, deduplicated synthesis inventory from the actual lessons.
import {createHash} from 'node:crypto'
import {lessons} from '../src/data/lessons.js'
import {consonants,vowelPairs,extraVowels} from '../src/data/reference.js'
import {ruleLessons} from '../src/data/rules.js'
import {spellingRuleGroups,leadingExamples} from '../src/data/toneReference.js'
import {recordedAudio} from '../src/data/recordedAudio.js'
import {hasNativeLetterAudio,exampleWord} from '../src/data/letterAudio.js'

const norm=s=>s.replace(/\s+/g,'').normalize('NFC')
const existing=new Set([...recordedAudio].map(norm))
const nativeWords=new Set(consonants.filter(c=>hasNativeLetterAudio(c.char,'word')).map(c=>norm(exampleWord(c))))
const items=new Map()
function add(text,kind,lessonId,force=false) {
  if(!text)return
  // Keep spaces in full consonant names. Otherwise match Thai orthography
  // rather than the pedagogical spaces used to show individual words.
  const spoken=kind==='letter-full'?text.trim().normalize('NFC'):norm(text)
  if(!force&&(existing.has(spoken)||nativeWords.has(spoken)))return
  if(!items.has(spoken))items.set(spoken,{text:spoken,file:createHash('sha256').update(spoken).digest('hex').slice(0,24)+'.mp3',kinds:[],lessons:[]})
  const item=items.get(spoken)
  if(!item.kinds.includes(kind))item.kinds.push(kind)
  if(lessonId&&!item.lessons.includes(lessonId))item.lessons.push(lessonId)
}
for(const l of lessons){
  for(const c of l.consonants)for(const mode of ['full','letter','word']){
    if(hasNativeLetterAudio(c.char,mode))continue
    add(mode==='full'?c.fullName:mode==='letter'?c.fullName.split(' ')[0]:exampleWord(c),'letter-'+mode,l.id,true)
  }
  for(const w of [...l.words,...l.practiceWords])add(w.thai,'word',l.id)
  for(const s of [...l.sentences,...l.practiceSentences]){
    add(s.thai,'sentence',l.id,l.practiceSentences.some(p=>norm(p.thai)===norm(s.thai))) // Every displayed practice sentence must have Google audio.
    for(const w of s.words)add(w,'sentence-word',l.id)
  }
  for(const ex of ruleLessons[l.id].examples)add(ex.thai,'rule',l.id)
  for(const t of l.toneExamples||[])add(t.syllable,'tone',l.id,l.id==='L16')
}
for(const group of spellingRuleGroups)for(const x of [...group.unmarked,...group.marked])add(x.example?.thai,'reference',null,true)
for(const ex of leadingExamples)add(ex.thai,'reference',null,true)
for(const pair of vowelPairs)for(const v of pair.slice(0,2))add(v,'vowel',null,true)
for(const [v] of extraVowels)add(({อำ:'อํา',ฤๅ:'ฤา',ฦๅ:'ฦา'})[v]||v,'vowel',null,true)
const inventory={version:1,provider:'google-cloud-tts',model:'gemini-2.5-flash-tts',voice:'Kore',language:'th-TH',style:'natural, careful teaching diction; slightly slower than everyday speech; preserve vowel lengths and tones; exactly once; no explanation or extra syllables',items:[...items.values()]}
if(new Set(inventory.items.map(x=>x.file)).size!==inventory.items.length)throw Error('Filename collision')
console.log(JSON.stringify(inventory,null,2))
