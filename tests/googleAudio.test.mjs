import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {googleAudioManifest} from '../src/data/googleAudioManifest.js'
import {googleAudioFile} from '../src/data/googleAudio.js'
import {consonants} from '../src/data/reference.js'
import {hasNativeLetterAudio,letterAudioFile} from '../src/data/letterAudio.js'
const inventory=JSON.parse(execFileSync(process.execPath,['scripts/plan-google-audio.mjs'],{encoding:'utf8'}))
test('Google batch includes unique text and filenames and all 19 lessons',()=>{
  assert.equal(inventory.provider,'google-cloud-tts')
  assert.equal(inventory.model,'gemini-2.5-flash-tts')
  assert.equal(inventory.voice,'Kore')
  assert.equal(new Set(inventory.items.map(x=>x.text)).size,inventory.items.length)
  assert.equal(new Set(inventory.items.map(x=>x.file)).size,inventory.items.length)
  assert.equal(new Set(inventory.items.flatMap(x=>x.lessons)).size,19)
  for(const s of ['มอ','นอ','หนู','ตาม','มานานไหม','กา'])assert.ok(inventory.items.some(x=>x.text===s),s)
})
test('Google production manifest is either unactivated or complete and byte-verified',()=>{
  const index=googleAudioManifest.samples
  const media=new URL('../public/audio/',import.meta.url)
  if(!index.length){
    assert.equal(googleAudioFile('ตาม'),null)
    return // Only a local/staged unactivated draft is permitted.
  }
  const manifest=JSON.parse(readFileSync(new URL('google-tts/manifest.json',media)))
  const samples=manifest.samples
  assert.equal(index.length,inventory.items.length)
  assert.equal(samples.length,inventory.items.length)
  const byText=new Map(samples.map(x=>[x.text,x]))
  for(const item of inventory.items){
    const s=byText.get(item.text)
    assert.ok(s,item.text)
    assert.equal(googleAudioFile(item.text),'google-tts/'+item.file)
    assert.equal(s.file,item.file)
    const bytes=readFileSync(new URL('google-tts/'+s.file,media))
    assert.equal(bytes.length,s.bytes)
    assert.equal(createHash('sha256').update(bytes).digest('hex'),s.sha256)
    assert.equal(s.model,inventory.model)
    assert.equal(s.voice,inventory.voice)
    assert.ok(s.seconds>=s.sourceSeconds && s.peak>90)
  }
})
test('Google upload never replaces verified native recordings',()=>{
  for (const c of consonants)for(const mode of ['full','letter','word'])
    if(hasNativeLetterAudio(c.char,mode))assert.match(letterAudioFile(c.char,mode),/^native-letters\//)
})

test('all displayed sentences in all 19 lessons have independent Google audio and use it on playback',async()=>{
  const {lessons}=await import('../src/data/lessons.js')
  const {audio}=await import('../src/engine/audio.js')
  const oldWindow=globalThis.window, oldAudio=globalThis.Audio
  const played=[]
  let unavailable=0,deviceSpeech=0
  globalThis.window={speechSynthesis:{cancel(){},speak(){deviceSpeech++}}}
  globalThis.Audio=class {constructor(src){this.src=src}play(){played.push(this.src);return Promise.resolve()}pause(){}}
  try {
    const all=lessons.flatMap(l=>l.practiceSentences.map(s=>({lesson:l.id,text:s.thai})))
    assert.equal(all.length,180)
    const inventoryFiles=new Set(inventory.items.map(x=>x.file))
    for(const {lesson,text} of all){
      const path=googleAudioFile(text)
      assert.ok(path,lesson+' missing Google audio: '+text)
      assert.ok(inventoryFiles.has(path.slice('google-tts/'.length)),text)
      audio.speakSentence(text,()=>unavailable++)
      assert.equal(played.at(-1),'/audio/'+path,lesson+' wrong playback source: '+text)
    }
    assert.equal(played.length,180)
    assert.equal(unavailable,0)
    assert.equal(deviceSpeech,0)
    audio.speakSentence('unknown sample not in inventory',()=>unavailable++)
    assert.equal(unavailable,1)
    assert.equal(played.length,180)
    assert.equal(deviceSpeech,0)
  }finally{
    audio.stop()
    globalThis.window=oldWindow
    globalThis.Audio=oldAudio
  }
})

test('all reference-page tone, rule and vowel examples use Google audio, even when a legacy recording exists',async()=>{
  const {lessons}=await import('../src/data/lessons.js')
  const {vowelPairs,extraVowels}=await import('../src/data/reference.js')
  const {spellingRuleGroups,leadingExamples}=await import('../src/data/toneReference.js')
  const {referenceAudioFile}=await import('../src/data/googleAudio.js')
  const {audio}=await import('../src/engine/audio.js')
  const visible=[...lessons.find(l=>l.id==='L16').toneExamples.map(t=>t.syllable),...spellingRuleGroups.flatMap(g=>[...g.unmarked,...g.marked].map(x=>x.example?.thai).filter(Boolean)),...leadingExamples.map(x=>x.thai),...vowelPairs.flatMap(p=>p.slice(0,2)),...extraVowels.map(v=>v[0])]
  const oldWindow=globalThis.window,oldAudio=globalThis.Audio,played=[]
  let unavailable=0,deviceSpeech=0
  globalThis.window={speechSynthesis:{cancel(){},speak(){deviceSpeech++}}}
  globalThis.Audio=class{constructor(src){this.src=src}play(){played.push(this.src);return Promise.resolve()}pause(){}}
  try{
    assert.equal(visible.length,69)
    for(const text of visible){
      const file=referenceAudioFile(text)
      assert.ok(file,'Missing Google reference sample: '+text)
      assert.match(file,/^google-tts\//)
      audio.speakReference(text,()=>unavailable++)
      assert.equal(played.at(-1),'/audio/'+file,'Wrong source: '+text)
    }
    assert.equal(played.length,69)
    assert.equal(unavailable,0)
    audio.speakReference('unknown',()=>unavailable++)
    assert.equal(unavailable,1)
    assert.equal(deviceSpeech,0)
  }finally{audio.stop();globalThis.window=oldWindow;globalThis.Audio=oldAudio}
})
