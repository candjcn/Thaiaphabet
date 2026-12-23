import { consonants } from './reference.js'

const byChar = new Map(consonants.map(c => [c.char, c]))
const byFull = new Map(consonants.map(c => [c.fullName, c]))
const byWord = new Map(consonants.map(c => [exampleWord(c), c]))
export function exampleWord(c) { return c.fullName.split(' ').slice(1).join(' ') }
export function letterAudioFile(char, mode='full') {
  if (!byChar.has(char) || !['full','letter','word'].includes(mode)) return null
  return 'letters/'+char.codePointAt(0).toString(16).padStart(4,'0')+'-'+mode+'.mp3'
}
export function resolveLetterAudio(text) {
  const full=byFull.get(text)
  if(full) return letterAudioFile(full.char,'full')
  if(byChar.has(text)) return letterAudioFile(text,'letter')
  const word=byWord.get(text)
  return word ? letterAudioFile(word.char,'word') : null
}
