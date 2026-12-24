import { consonants } from './reference.js'
import { nativeLetterModes } from './nativeLetterAudio.js'
import { googleAudioFile } from './googleAudio.js'

const byChar = new Map(consonants.map(c => [c.char, c]))
const byFull = new Map(consonants.map(c => [c.fullName, c]))
const byWord = new Map(consonants.map(c => [exampleWord(c), c]))
export function exampleWord(c) { return c.fullName.split(' ').slice(1).join(' ') }
export const hasNativeLetterAudio = (char, mode='full') => nativeLetterModes[char]?.includes(mode) ?? false
export const letterAudioLabel = (char, mode='full') => hasNativeLetterAudio(char,mode) ? '真人' : letterAudioFile(char,mode)?.startsWith('google-tts/') ? 'Google 合成' : '合成'
export function syntheticLetterAudioFile(char, mode='full') {
  if (!byChar.has(char) || !['full','letter','word'].includes(mode)) return null
  return 'letters/'+char.codePointAt(0).toString(16).padStart(4,'0')+'-'+mode+'.mp3'
}
export function letterAudioFile(char, mode='full') {
  const synthetic=syntheticLetterAudioFile(char,mode)
  if (hasNativeLetterAudio(char,mode) && synthetic) return synthetic.replace('letters/','native-letters/')
  if (!synthetic) return null
  const c=byChar.get(char)
  const text=mode==='full'?c.fullName:mode==='letter'?c.fullName.split(' ')[0]:exampleWord(c)
  return googleAudioFile(text) || synthetic
}
export function resolveLetterAudio(text) {
  const full=byFull.get(text)
  if(full) return letterAudioFile(full.char,'full')
  if(byChar.has(text)) return letterAudioFile(text,'letter')
  const word=byWord.get(text)
  return word ? letterAudioFile(word.char,'word') : null
}
