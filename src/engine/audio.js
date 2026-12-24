import { letterAudioFile, resolveLetterAudio } from '../data/letterAudio.js'
import { recordedAudio } from '../data/recordedAudio.js'
import { googleAudioFile, referenceAudioFile } from '../data/googleAudio.js'
// 音频引擎
// 真人教材 MP3 与已有 WAV 优先；其余课程音频为本地 Google MP3。

let currentAudio = null
const normalizedRecording = new Map([...recordedAudio].map(name=>[name.replace(/\s+/g,''),name]))
// Start discovery early; some browsers initially return an empty voice list.
if (typeof window !== 'undefined') window.speechSynthesis?.getVoices()

// 元音 char（课程中使用的格式）→ 音频文件名的映射
const VOWEL_MAP = {
  // 单个元音符号（上/下标）— 带和不带 - 前缀都映射
  'า': 'อา', 'ี': 'อี', 'ู': 'อู', 'ิ': 'อิ', 'ึ': 'อึ', 'ุ': 'อุ',
  '-ิ': 'อิ', '-ึ': 'อึ', '-ุ': 'อุ',
  // 前置元音
  'เ-': 'เอ', 'แ-': 'แอ', 'โ-': 'โอ', 'ไ-': 'ไอ', 'ใ-': 'ใอ',
  // 后置元音
  '-ะ': 'อะ', '-อ': 'ออ', '-ือ': 'อือ',
  // 复合/包围元音
  'อำ': 'อํา', 'เ-า': 'เอา', 'เ-อ': 'เออ', 'เ-ีย': 'เอีย',
  '-ัว': 'อัว', 'เ-ือ': 'เอือ',
  // 短元音
  'อั': 'อะ', 'ั': 'อะ', 'ฤๅ': 'ฤา', 'ฦๅ': 'ฦา',
  'แ-ะ': 'แอะ', 'โ-ะ': 'โอะ', 'เ-าะ': 'เอาะ', 'เ-อะ': 'เออะ',
}

const BASE = import.meta.env?.BASE_URL || '/'

function getLocalAudioUrl(filename) {
  return `${BASE}audio/${encodeURIComponent(filename)}.wav`
}

// 获取本地音频文件名
function getLocalAudioName(text) {
  if (!text) return null
  // 元音：查表
  if (VOWEL_MAP[text]) return VOWEL_MAP[text]
  // 单词和句子：直接用文本作为文件名
  return text
}

export const audio = {
  // 播放泰语文本：全部使用本地音频文件
  stop() {
    if (currentAudio) { currentAudio.pause(); currentAudio = null }
    window.speechSynthesis?.cancel()
  },
  speakThai(text) {
    if (!text) return
    this.stop()

    const letterFile = resolveLetterAudio(text)
    const localName = getLocalAudioName(text)
    const recording = recordedAudio.has(localName) ? localName : normalizedRecording.get(localName.replace(/\s+/g,''))
    // Preserve the selected letter pronunciation for single consonants and
    // full names, but keep existing WAVs for ordinary example words.
    if (letterFile && (letterFile.startsWith('native-letters/') || !recording || text.length===1)) {
      this._playLetterFile(letterFile); return
    }
    const generated = !recording && googleAudioFile(localName)
    if (generated) { this._playLetterFile(generated); return }
    const a = new Audio(getLocalAudioUrl(recording || localName))
    currentAudio = a
    a.play().catch(() => {
      // 本地文件不存在时回退到浏览器 TTS
      if (currentAudio === a) this._fallbackSpeak(text)
    })
  },

  // Dedicated MP3s ensure same-sounding consonants have their own complete names.
  speakLetter(char, mode='full', onUnavailable=()=>{}) {
    this.stop()
    const file=letterAudioFile(char, mode)
    if (!file) { onUnavailable(); return }
    this._playLetterFile(file,onUnavailable)
  },
  _playLetterFile(file,onUnavailable=()=>{}) {
    const a=new Audio(BASE+'audio/'+file)
    currentAudio=a
    a.play().catch(()=>{if(currentAudio===a)onUnavailable()})
  },

  // Every complete course sentence uses the verified Google MP3.
  // Never silently fall back to legacy WAV or browser speech for this action.
  speakSentence(text, onUnavailable=()=>{}) {
    if (!text) return
    this.stop()
    const file=googleAudioFile(text)
    if (!file) { onUnavailable(); return }
    this._playLetterFile(file,onUnavailable)
  },

  // Reference examples must use the verified independent Google MP3.
  // No WAV, native-word or browser TTS substitution here.
  speakReference(text, onUnavailable=()=>{}) {
    if (!text) return
    this.stop()
    const file=referenceAudioFile(text)
    if (!file) { onUnavailable(); return }
    this._playLetterFile(file,onUnavailable)
  },

  // Individual words retain the existing native/WAV/Google priority.
  speakPractice(text, onUnavailable = () => {}) {
    if (!text) return
    this.stop()
    const file = resolveLetterAudio(text)
    const recording = recordedAudio.has(text) ? text : normalizedRecording.get(text.replace(/\s+/g,''))
    if (file?.startsWith('native-letters/') || (!recording && (file?.endsWith('-word.mp3') || file?.startsWith('google-tts/')))) {
      this._playLetterFile(file,onUnavailable); return
    }
    const fallback = () => {
      const synth = window.speechSynthesis
      const voice = synth?.getVoices().find(v => /^th(?:[-_]|$)/i.test(v.lang))
      if (!voice) { onUnavailable(); return }
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'th-TH'
      utterance.voice = voice
      utterance.rate = 0.85
      utterance.onerror = event => { if (!['canceled','interrupted'].includes(event.error)) onUnavailable() }
      synth.speak(utterance)
    }
    if (!recording) {
      const generated = googleAudioFile(text)
      if (generated) { this._playLetterFile(generated,onUnavailable); return }
      fallback(); return
    }
    const a = new Audio(getLocalAudioUrl(recording))
    currentAudio = a
    a.play().catch(() => { if (currentAudio === a) fallback() })
  },

  // 浏览器 TTS 回退方案
  _fallbackSpeak(text) {
    const synth = window.speechSynthesis
    if (!synth) return
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'th-TH'
    utterance.rate = 0.8
    synth.speak(utterance)
  },

  // 预加载音频
  preload(text) {
    const localName = getLocalAudioName(text)
    const a = new Audio()
    a.preload = 'auto'
    const recording = recordedAudio.has(localName) ? localName : normalizedRecording.get(localName.replace(/\s+/g,''))
    const letterFile = resolveLetterAudio(text)
    const file = letterFile && (letterFile.startsWith('native-letters/') || !recording || text.length===1)
      ? letterFile : (!recording && googleAudioFile(localName))
    a.src = file ? BASE+'audio/'+file : getLocalAudioUrl(recording || localName)
  },

  // 播放音效
  playCorrect() {
    this._playTone([523.25, 659.25, 783.99], 0.15)
  },

  playIncorrect() {
    this._playTone([311.13, 233.08], 0.2)
  },

  playClick() {
    this._playTone([800], 0.05)
  },

  playCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.50]
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone([freq], 0.15), i * 150)
    })
  },

  _playTone(frequencies, duration) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      frequencies.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = freq
        osc.type = 'sine'
        gain.gain.setValueAtTime(0.3, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
        osc.start(ctx.currentTime + i * 0.05)
        osc.stop(ctx.currentTime + duration + i * 0.05)
      })
    } catch {
      // AudioContext not available
    }
  },
}
