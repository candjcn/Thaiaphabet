// Expanded edition of the classroom mnemonic: each row has a real syllable
// and uses the same tone engine as the lesson rules.
import { classNames, toneFor, toneNames } from './rules.js'

export const toneLegend = toneNames.map((name,index)=>({name,number:index+1}))
export const toneNumber = name => toneNames.indexOf(name)+1

export const liveFinals = [
  {sound:'/m/',letters:'ม',name:'แม่กม'},
  {sound:'/n/',letters:'น ญ ณ ร ล ฬ',name:'แม่กน'},
  {sound:'/ŋ/',letters:'ง',name:'แม่กง'},
  {sound:'/j/',letters:'ย',name:'แม่เกย'},
  {sound:'/w/',letters:'ว',name:'แม่เกอว'},
]
export const deadFinals = [
  {sound:'/k/',letters:'ก ข ค ฆ',name:'แม่กก'},
  {sound:'/t/',letters:'ด จ ช ซ ฎ ฏ ฐ ฑ ฒ ต ถ ท ธ ศ ษ ส',name:'แม่กด'},
  {sound:'/p/',letters:'บ ป พ ฟ ภ',name:'แม่กบ'},
]

const unmarked = [
  {id:'short-open',label:'短元音（无尾音）',kind:'shortDead'},
  {id:'long-open',label:'长元音（无尾音）',kind:'live'},
  {id:'special',label:'特殊元音',kind:'live'},
  {id:'short-live-final',label:'短元音 + 清尾',kind:'live'},
  {id:'long-live-final',label:'长元音 + 清尾',kind:'live'},
  {id:'short-dead-final',label:'短元音 + 浊尾',kind:'shortDead'},
  {id:'long-dead-final',label:'长元音 + 浊尾',kind:'longDead'},
]
const marks = [
  {id:'mai-ek',mark:'่',name:'ไม้เอก',label:'标记 ่',kind:'live'},
  {id:'mai-tho',mark:'้',name:'ไม้โท',label:'标记 ้',kind:'live'},
  {id:'mai-tri',mark:'๊',name:'ไม้ตรี',label:'标记 ๊',kind:'live'},
  {id:'mai-chattawa',mark:'๋',name:'ไม้จัตวา',label:'标记 ๋',kind:'live'},
]
const examples = {
  mid: [
    ['เกาะ','岛'],['ตา','眼睛'],['ใจ','心'],['กิน','吃'],['จาน','盘子'],
    ['กบ','青蛙'],['จาก','从；离开'],['ไก่','鸡'],['ป้า','阿姨'],['โต๊ะ','桌子','shortDead'],['จ๋า','亲切呼唤'],
  ],
  high: [
    ['เถอะ','吧（语气词）'],['ขา','腿'],['เขา','他'],['ฝน','雨'],['หาง','尾巴'],
    ['ศึก','战事'],['ถูก','正确；便宜'],['ข่า','南姜'],['ข้าว','米饭'],null,null,
  ],
  low: [
    ['แพะ','山羊'],['มา','来'],['ทำ','做'],['คุณ','你'],['งาน','工作'],
    ['นก','鸟'],['มาก','很多'],['พ่อ','爸爸'],['น้ำ','水'],null,null,
  ],
}

export const spellingRuleGroups = ['mid','high','low'].map(cls=>{
  const makeRow=(rule,index)=>{
    const example=examples[cls][index]
    const kind=example?.[2]||rule.kind
    const tone=toneFor(cls,kind,rule.mark||'')
    return {...rule,kind,tone,number:tone?toneNumber(tone):null,
      example:example?{thai:example[0],meaning:example[1]}:null}
  }
  return {cls,name:classNames[cls],
    unmarked:unmarked.map(makeRow),
    marked:marks.map((rule,index)=>makeRow(rule,index+unmarked.length))}
})

export const specialVowels = ['ำ','ไ-','ใ-','เ-า']
export const leadingExamples = [
  {thai:'หนู',meaning:'老鼠',rule:'ห นำ：ห 引导单低辅音，通常不另发音；按高辅音规则。',tone:toneFor('high','live')},
  {thai:'อยู่',meaning:'在；居住',rule:'อ นำ ย：อย่า、อยู่、อย่าง、อยาก 按中辅音规则。',tone:toneFor('mid','live','่')},
  {thai:'ปลา',meaning:'鱼',rule:'真复辅音：如 ปล、กล、ขว，通常按第一个辅音的类别。',tone:toneFor('mid','live')},
]
