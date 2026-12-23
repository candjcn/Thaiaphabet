import test from 'node:test'
import assert from 'node:assert/strict'
import { spellingRuleGroups, toneLegend, liveFinals, deadFinals, leadingExamples } from '../src/data/toneReference.js'
import { consonants } from '../src/data/reference.js'
import { toneFor } from '../src/data/rules.js'
test('expanded mnemonic covers every unmarked combination and conventional tone mark',()=>{
  assert.deepEqual(toneLegend.map(t=>t.name),['平声','低声','降声','高声','升声'])
  const expected={
    mid:[[2,1,1,1,1,2,2],[2,3,4,5]],
    high:[[2,5,5,5,5,2,2],[2,3,null,null]],
    low:[[4,1,1,1,1,4,3],[3,4,null,null]]
  }
  const byChar=new Map(consonants.map(c=>[c.char,c.class]))
  const examples=new Set()
  for(const g of spellingRuleGroups){
    assert.equal(g.unmarked.length,7)
    assert.deepEqual(g.unmarked.map(r=>r.number),expected[g.cls][0])
    assert.deepEqual(g.marked.map(r=>r.number),expected[g.cls][1])
    for(const r of [...g.unmarked,...g.marked]){
      assert.equal(r.tone,toneFor(g.cls,r.kind,r.mark||''))
      if(!r.tone){assert.equal(r.example,null);continue}
      assert.ok(r.example.thai&&r.example.meaning)
      const first=[...r.example.thai].find(ch=>byChar.has(ch))
      assert.equal(byChar.get(first),g.cls)
      assert.ok(!examples.has(r.example.thai))
      examples.add(r.example.thai)
      if(r.mark) assert.ok(r.example.thai.includes(r.mark))
    }
  }
  assert.equal(examples.size,29)
})
test('eight standard final sounds and common effective-initial cases',()=>{
  assert.deepEqual(liveFinals.map(x=>x.sound),['/m/','/n/','/ŋ/','/j/','/w/'])
  assert.deepEqual(deadFinals.map(x=>x.sound),['/k/','/t/','/p/'])
  const letters=[...liveFinals,...deadFinals].flatMap(f=>f.letters.split(' '))
  assert.equal(new Set(letters).size,letters.length)
  assert.deepEqual(leadingExamples.map(x=>[x.thai,x.tone]),[['หนู','升声'],['อยู่','低声'],['ปลา','平声']])
})
