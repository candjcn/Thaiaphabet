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
