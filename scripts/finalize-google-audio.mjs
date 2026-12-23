// Gate the production switch: only a complete, hash-verified inventory is
// accepted. No browser voice is silently represented as Google audio.
import {readFileSync,writeFileSync,existsSync,copyFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {resolve,join} from 'node:path'
const dir=resolve(process.argv[2]||'public/audio/google-tts')
const inventory=JSON.parse(execFileSync(process.execPath,['scripts/plan-google-audio.mjs'],{encoding:'utf8'}))
const samples=[]
for(const item of inventory.items){
  const file=join(dir,item.file)
  const receipt=file.replace(/\.mp3$/,'.json')
  if (!existsSync(file)||!existsSync(receipt))throw Error('Missing Google sample: '+item.text+' ('+item.file+')')
  const meta=JSON.parse(readFileSync(receipt,'utf8'))
  const bytes=readFileSync(file)
  if(meta.text!==item.text||meta.file!==item.file||meta.voice!==inventory.voice||meta.model!==inventory.model||meta.provider!==inventory.provider||meta.sha256!==createHash('sha256').update(bytes).digest('hex')||meta.bytes!==bytes.length||meta.seconds<=0||meta.peak<=90)throw Error('Invalid Google sample: '+item.file)
  samples.push(meta)
}
const manifest={provider:inventory.provider,model:inventory.model,voice:inventory.voice,samples}
const target=resolve('public/audio/google-tts')
mkdirSync(target,{recursive:true})
for(const sample of samples)if(dir!==target)copyFileSync(join(dir,sample.file),join(target,sample.file))
writeFileSync(join(target,'manifest.json'),JSON.stringify(manifest,null,2)+'\n')
writeFileSync('src/data/googleAudioManifest.js','export const googleAudioManifest = '+JSON.stringify(manifest,null,2)+'\n')
console.log('Verified',samples.length,'independent Google MP3s, bytes:',samples.reduce((s,x)=>s+x.bytes,0),'boundary review flags:',samples.filter(s=>s.boundaryReview).length)
