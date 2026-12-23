import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/lessons.js'
import { consonants, alphabetOrder, vowelPairs, extraVowels, toneRows, displayVowel, displayPart } from '../src/data/reference.js'
test('nineteen unique lessons, each containing quiz content',()=>{
  assert.equal(lessons.length,19)
  assert.deepEqual(lessons.map(l=>l.id),Array.from({length:19},(_,i)=>'L'+(i+1)))
  for(const l of lessons) assert.ok(l.words.length)
})
test('all 44 consonants with correct class counts and retired letters marked',()=>{
  assert.equal(consonants.length,44)
  assert.deepEqual(consonants.map(c=>c.char),alphabetOrder)
  assert.equal(new Set(lessons.flatMap(l=>l.consonants.map(c=>c.char))).size,44)
  for(const [c,n] of [['mid',9],['high',11],['low',24]]) assert.equal(consonants.filter(x=>x.class===c).length,n)
  assert.deepEqual(consonants.filter(c=>c.obsolete).map(c=>c.char),['ฃ','ฅ'])
})
test('word decompositions reconstruct their original spelling',()=>{
  for(const l of lessons)for(const w of l.words)assert.equal(w.parts.join(''),w.thai,l.id+': '+w.thai)
})
test('vowel placeholders and tone rule coverage',()=>{
  assert.equal(displayVowel('ี'),'◌ี')
  assert.equal(displayVowel('เ-ีย'),'เ◌ีย')
  assert.equal(displayPart('้'),'◌้')
  assert.equal(vowelPairs.length,12)
  assert.equal(extraVowels.length,8)
  assert.deepEqual(toneRows[2],['低辅音','平声','降声','高声','—','—','高声','降声'])
  assert.ok(lessons[18].toneExamples.some(t=>t.syllable==='มาก'&&t.tone==='降声'))
})

test('every lesson has at least twenty distinct decoding items and eight distinct oral sentences',()=>{
  let total=0, sentences=0
  for(const l of lessons){
    assert.ok(l.practiceWords.length>=20,l.id)
    assert.equal(new Set(l.practiceWords.map(w=>w.thai)).size,l.practiceWords.length,l.id)
    assert.ok(l.practiceSentences.length>=8,l.id)
    assert.equal(new Set(l.practiceSentences.map(w=>w.thai)).size,l.practiceSentences.length,l.id)
    for(const w of [...l.practiceWords,...l.practiceSentences]){
      assert.ok(w.thai && w.meaning && w.words.length && w.parts.length,l.id)
      assert.equal(w.parts.join(''),w.thai,l.id+': '+w.thai)
      assert.equal(w.groups.flat().join(''),w.thai)
      assert.equal(w.words.join(''),w.thai)
      assert.ok(!/[ฃฅ]/u.test(w.thai),'Retired letters must not appear in active drills')
    }
    total+=l.practiceWords.length;sentences+=l.practiceSentences.length
  }
  assert.ok(total>=380)
  assert.ok(sentences>=152)
})
test('review items occur in earlier lessons; unknown glyphs are marked for guided reading',()=>{
  const earlier=new Set(),learned=new Set()
  for (const l of lessons) {
    for (const c of l.consonants) if(!c.obsolete) learned.add(c.char)
    for (const v of l.vowels) for(const c of v.char) if(/[\u0E01-\u0E4E]/u.test(c)) learned.add(c)
    for (const m of l.toneMarks||[]) learned.add(m.char)
    if(l.id!=='L1')assert.ok(l.practiceWords.some(w=>w.stage==='review'),l.id)
    for (const w of l.practiceWords) if(w.stage==='review') assert.ok(earlier.has(w.thai),l.id+': '+w.thai)
    for (const w of [...l.practiceWords,...l.practiceSentences]) {
      if([...w.thai].some(c=>/[\u0E01-\u0E4E]/u.test(c)&&!learned.has(c)))assert.ok(w.preview&&w.note,l.id+': '+w.thai)
      else if(w.preview)assert.ok(w.note,l.id+': '+w.thai)
    }
    for (const w of l.practiceWords) earlier.add(w.thai)
  }
})
