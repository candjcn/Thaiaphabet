// A manifest gets generated only from verified, fully downloaded Google MP3s.
// An empty map is safe for incomplete local development; do not deploy the
// full Google rollout until inventory validation passes.
import {googleAudioManifest as manifest} from './googleAudioManifest.js'
const files = new Map(manifest.samples.map(s=>[s.text,s.file]))
export function googleAudioFile(text) {
  if (!text) return null
  const raw = text.trim().normalize('NFC')
  const file = files.get(raw) || files.get(raw.replace(/\s+/g,''))
  return file ? 'google-tts/'+file : null
}

// Match display forms in the reference to the canonical synthesis inventory.
export function referenceAudioFile(text) {
  const spoken = ({อำ:'อํา',ฤๅ:'ฤา',ฦๅ:'ฦา'})[text] || text
  return googleAudioFile(spoken)
}
