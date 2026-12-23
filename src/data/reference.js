import { lessons } from './lessons.js'
export const alphabetOrder = [...'กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ']
const byLetter = new Map(lessons.flatMap(l=>l.consonants.map(c=>[c.char,{...c,lessonId:l.id}])))
export const consonants = alphabetOrder.map(c=>byLetter.get(c)).filter(Boolean)
export const classLabel = c=>({mid:'中辅音',high:'高辅音',low:'低辅音'})[c]||'辅音'
export const classColor = c=>({mid:'text-emerald-700',high:'text-red-700',low:'text-blue-700'})[c]||'text-slate-700'
export function displayVowel(v){
  if(v.includes('-'))return v.replace('-', '◌')
  if(/^[ะาิีึืุูัำ]/u.test(v))return '◌'+v
  return v
}
export function displayPart(v){return /^[ัิีึืุู็่้๊๋์]/u.test(v)?'◌'+v:v}
export const vowelPairs = [
  ['อะ','อา','a','aː'],['อิ','อี','i','iː'],['อึ','อือ','ɯ','ɯː'],['อุ','อู','u','uː'],
  ['เอะ','เอ','e','eː'],['แอะ','แอ','ɛ','ɛː'],['โอะ','โอ','o','oː'],['เอาะ','ออ','ɔ','ɔː'],['เออะ','เออ','ɤ','ɤː'],
  ['เอียะ','เอีย','ia','iaː'],['เอือะ','เอือ','ɯa','ɯaː'],['อัวะ','อัว','ua','uaː'],
]
export const extraVowels = [['อำ','am'],['ไอ','ai'],['ใอ','ai'],['เอา','ao'],['ฤ','rɯ / ri / rɤː（依词而定）'],['ฤๅ','rɯː'],['ฦ','lɯ（历史形式）'],['ฦๅ','lɯː（历史形式）']]
export const toneRows = [
  ['中辅音','平声','低声','降声','高声','升声','低声','低声'],
  ['高辅音','升声','低声','降声','—','—','低声','低声'],
  ['低辅音','平声','降声','高声','—','—','高声','降声']
]
