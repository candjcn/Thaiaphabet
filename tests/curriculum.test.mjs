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
