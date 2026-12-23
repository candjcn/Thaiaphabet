import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { consonants, toneRows } from '../src/data/reference.js'
import { lessons } from '../src/data/lessons.js'
import { exampleWord, letterAudioFile, resolveLetterAudio, syntheticLetterAudioFile, hasNativeLetterAudio } from '../src/data/letterAudio.js'
import { ruleLessons, ruleQuestions, toneFor, toneNames } from '../src/data/rules.js'
import { googleAudioFile } from '../src/data/googleAudio.js'

const media=new URL('../public/audio/',import.meta.url)
const manifest=JSON.parse(readFileSync(new URL('letters/manifest.json',media)))
const pronunciations=JSON.parse(readFileSync(new URL('../scripts/letter-pronunciation.json',import.meta.url)))
test('all 44 consonants have full, isolated letter and isolated example word audio files',()=>{
  assert.equal(Object.keys(manifest).length,132)
  assert.equal(readdirSync(new URL('letters/',media)).filter(x=>x.endsWith('.mp3')).length,132)
  for(const c of consonants){
    const [short,word]=pronunciations[c.char]
    for(const [mode,phones] of [['full',short+' '+word],['letter',short],['word',word]]){
      const path=syntheticLetterAudioFile(c.char,mode), file=path.split('/')[1]
      const bytes=readFileSync(new URL(path,media))
      assert.ok(bytes.length>1000)
      assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest[file].sha256)
      assert.ok(manifest[file].seconds>0.9 && manifest[file].seconds<5)
      assert.equal(manifest[file].phonemes,phones)
    }
    assert.equal(resolveLetterAudio(c.fullName),letterAudioFile(c.char,'full'))
    assert.equal(resolveLetterAudio(c.char),letterAudioFile(c.char,'letter'))
    assert.equal(resolveLetterAudio(exampleWord(c)),letterAudioFile(c.char,'word'))
  }
  assert.notEqual(manifest['0e19-full.mp3'].sha256,manifest['0e13-full.mp3'].sha256)
  assert.notEqual(manifest['0e19-full.mp3'].sha256,manifest['0e19-letter.mp3'].sha256)
  assert.equal(manifest['0e19-full.mp3'].phonemes,'nɔː→ nuː↗')
  assert.equal(resolveLetterAudio('สวัสดี'),null)
})
test('tone decision table matches three consonant classes, with unsupported combinations excluded',()=>{
  for(const [i,cls] of ['mid','high','low'].entries()){
    const actual=[toneFor(cls,'live'),...['่','้','๊','๋'].map(m=>toneFor(cls,'live',m)||'—'),toneFor(cls,'shortDead'),toneFor(cls,'longDead')]
    assert.deepEqual(actual,toneRows[i].slice(1))
  }
  assert.equal(toneFor('mid','shortDead','๊'),'高声')
  assert.equal(toneFor('low','shortDead'),'高声')
  assert.equal(toneFor('low','longDead'),'降声')
  assert.equal(toneFor('unknown','live'),null)
})
test('every lesson has relevant rule content, examples and self-checks; final lesson has 32 rule questions',()=>{
  let total=0
  const learned=new Set()
  for(const l of lessons){
    for(const item of [...l.consonants.filter(x=>!x.obsolete),...l.vowels,...(l.toneMarks||[])])for(const ch of item.char)learned.add(ch)
    if(l.id==='L12')learned.add('็') // Explicitly introduced in the rule lesson.
    const r=ruleLessons[l.id]
    assert.ok(r.title&&r.intro&&r.points.length>=2)
    assert.ok(r.examples.length>=5)
    for(const ex of r.examples){
      assert.ok(ex.thai&&ex.meaning&&ex.structure&&ex.reason)
      assert.ok(toneNames.includes(ex.tone))
      assert.equal(toneFor(ex.cls,ex.kind,ex.mark),ex.tone)
      assert.ok([...ex.thai].every(ch=>learned.has(ch)),l.id+': '+ex.thai)
    }
    for(const q of ruleQuestions(l.id)){
      assert.ok(q.options.length>=2&&q.prompt&&q.explanation)
      assert.equal(new Set(q.options).size,q.options.length)
      assert.ok(q.options.includes(q.answer),l.id+': '+q.prompt)
      assert.ok([...q.word].every(ch=>learned.has(ch)),l.id+': '+q.word)
    }
    assert.equal(ruleQuestions(l.id).length,l.id==='L19'?32:6)
    total+=r.examples.length
  }
  assert.equal(total,146)
})

test('DLI native audio has 42 modern full names, safe isolated clips, and explicit synthetic fallback',()=>{
  const source=JSON.parse(readFileSync(new URL('native-letters/manifest.json',media)))
  const files=source.files
  assert.equal(Object.keys(files).length,76)
  assert.equal(readdirSync(new URL('native-letters/',media)).filter(x=>x.endsWith('.mp3')).length,76)
  for (const c of consonants) {
    assert.equal(hasNativeLetterAudio(c.char,'full'),!c.obsolete)
    for (const mode of ['full','letter','word']) {
      const path=letterAudioFile(c.char,mode)
      const filename=path.split('/')[1]
      if (hasNativeLetterAudio(c.char,mode)) {
        assert.match(path,/^native-letters\//)
        assert.equal(files[filename].char,c.char)
        assert.equal(files[filename].mode,mode)
        assert.ok(files[filename].seconds>0.4 && files[filename].seconds<3)
        assert.equal(createHash('sha256').update(readFileSync(new URL(path,media))).digest('hex'),files[filename].sha256)
      } else {
        const text=mode==='full'?c.fullName:mode==='letter'?c.fullName.split(' ')[0]:exampleWord(c)
        assert.equal(path,googleAudioFile(text)||syntheticLetterAudioFile(c.char,mode))
      }
    }
  }
  assert.equal(resolveLetterAudio('นอ หนู'),'native-letters/0e19-full.mp3')
  assert.equal(resolveLetterAudio('มอ ม้า'),'native-letters/0e21-full.mp3')
  assert.equal(resolveLetterAudio('เต่า'),'native-letters/0e15-word.mp3')
})
