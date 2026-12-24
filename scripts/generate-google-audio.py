#!/usr/bin/env python3
"""Generate one independent PCM/WAV response per inventory row, then MP3.
Run with ReelSpeak's Python environment and existing Google Cloud credentials.
No credential values are stored or printed. Retry partially completed runs safely.
"""
import argparse, array, concurrent.futures, hashlib, json, math, os, pathlib, subprocess, sys, tempfile, wave

def inspect_wav(path):
    with wave.open(str(path),'rb') as w:
        rate=w.getframerate(); frames=w.getnframes()
        if (rate,w.getnchannels(),w.getsampwidth())!=(24000,1,2) or not frames:
            raise ValueError('Unexpected provider PCM format')
        raw=w.readframes(frames)
        if len(raw)!=frames*2: raise ValueError('Truncated provider PCM')
    x=array.array('h',raw)
    if sys.byteorder!='little':x.byteswap()
    step=rate//100
    rms=[math.sqrt(sum(v*v for v in x[i:i+step])/len(x[i:i+step])) for i in range(0,len(x),step)]
    non=[i for i,v in enumerate(rms) if v>max(90,max(rms)*0.015)]
    if not non or len(non)<8 or frames/rate>30:
        raise ValueError('Silence or suspicious duration')
    # Preserve *all* returned speech, including very quiet endings. An active
    # boundary is logged for human review, rather than trimmed.
    return {'sourceSeconds':round(frames/rate,3),'voicedStart':non[0]/100,
            'voicedEnd':(non[-1]+1)/100,'peak':max(map(abs,x)),
            'boundaryReview':non[0]<=1 or non[-1]>=len(rms)-2}

def needs_review(text,checks):
    span=checks['voicedEnd']-checks['voicedStart']
    return checks['boundaryReview'] or not 0.12 <= span <= max(1.75,0.5*len(text.replace(' ',''))+1)

def main():
    p=argparse.ArgumentParser()
    p.add_argument('inventory',type=pathlib.Path);p.add_argument('output',type=pathlib.Path)
    p.add_argument('--backend',type=pathlib.Path,required=True,help='ReelSpeak backend directory')
    p.add_argument('--ffmpeg',default='ffmpeg');p.add_argument('--ffprobe',default='ffprobe')
    p.add_argument('--workers',type=int,default=2);p.add_argument('--limit',type=int)
    a=p.parse_args()
    inventory=json.loads(a.inventory.read_text())
    a.output.mkdir(parents=True,exist_ok=True)
    sys.path.insert(0,str(a.backend.resolve()))
    from ai.provider import google_cloud_tts as provider
    from config import providers
    if not provider.configured() or providers.GoogleTTS.MODEL!=inventory['model']:
        raise SystemExit('Matching Google Cloud TTS is not configured; no synthesis attempted.')
    def generate(item):
        mp3=a.output/item['file']; receipt=mp3.with_suffix('.json')
        if mp3.exists() and receipt.exists():
            old=json.loads(receipt.read_text())
            if old.get('sha256')==hashlib.sha256(mp3.read_bytes()).hexdigest() and old.get('text')==item['text'] and old.get('model')==inventory['model'] and old.get('voice')==inventory['voice'] and not needs_review(item['text'],old):
                return old
        with tempfile.TemporaryDirectory() as d:
            wav=pathlib.Path(d)/'source.wav'; encoded=pathlib.Path(d)/'output.mp3'
            instruction='Use a natural, conversational delivery. Use a slightly slower, easy-to-follow pace. Preserve standard Thai vowel lengths and lexical tones. Pronounce each written syllable clearly, without emphasizing or stretching it unnaturally. Read the exact text once. No repetition, explanation or extra speech. Leave a short silence before and after speaking.'
            meta=provider.synthesize_sentence(item['text'],inventory['voice'],'natural',str(wav),language='th',model=inventory['model'],instruction=instruction)
            checks=inspect_wav(wav)
            if needs_review(item['text'],checks):raise ValueError('Review and regenerate provider audio')
            # Add padding only; no source audio is trimmed, accelerated or cut.
            subprocess.run([a.ffmpeg,'-hide_banner','-loglevel','error','-y','-i',str(wav),'-af','adelay=120:all=1,apad=pad_dur=0.22','-ar','24000','-ac','1','-b:a','64k',str(encoded)],check=True,capture_output=True)
            blob=encoded.read_bytes()
            seconds=float(subprocess.check_output([a.ffprobe,'-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(encoded)],text=True))
            if len(blob)<1000 or seconds < checks['sourceSeconds'] or seconds > checks['sourceSeconds']+0.6:
                raise ValueError('Encoded audio duration mismatch')
            result={**item,**checks,'seconds':round(seconds,3),'bytes':len(blob),'sha256':hashlib.sha256(blob).hexdigest(),'provider':'google-cloud-tts','voice':meta['voice'],'model':meta['model']}
            mp3.write_bytes(blob)
            receipt.write_text(json.dumps(result,ensure_ascii=False,indent=2))
            return result
    selected=inventory['items'][:a.limit] if a.limit else inventory['items']
    errors=[]; outcomes=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1,min(4,a.workers))) as pool:
        futures={pool.submit(generate,item):item for item in selected}
        for f in concurrent.futures.as_completed(futures):
            try:
                result=f.result();outcomes.append(result)
                print(f'{len(outcomes)+len(errors)}/{len(selected)} OK {result["file"]} {result["seconds"]}s',flush=True)
            except Exception as error:
                # Never write provider response bodies or environment values.
                item=futures[f];errors.append({'file':item['file'],'type':type(error).__name__})
                print(f'{len(outcomes)+len(errors)}/{len(selected)} FAILED {item["file"]} {type(error).__name__}',flush=True)
    summary={'provider':inventory['provider'],'model':inventory['model'],'voice':inventory['voice'],'samples':sorted(outcomes,key=lambda x:x['file']),'errors':errors}
    (a.output/'manifest.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2))
    if errors:sys.exit(1)

if __name__=='__main__':main()
