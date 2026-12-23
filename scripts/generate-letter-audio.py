"""Generate original Thai letter clips from explicit phonemes, not cropped recordings.
Model: PyThaiNLP MakHamTTS Paradee (Apache-2.0), 24kHz female voice.
The script takes a model and a matching vocabulary config; never fetches credentials.
"""
import json, hashlib, sys, wave, subprocess, shutil
from pathlib import Path
import numpy as np
import onnxruntime as ort

root = Path(__file__).resolve().parent
pronunciations = json.loads((root / "letter-pronunciation.json").read_text())
model, config, out = map(Path, sys.argv[1:4])
out.mkdir(parents=True, exist_ok=True)
vocab = json.loads(config.read_text())["vocab"]
options = ort.SessionOptions()
options.intra_op_num_threads = 2
session = ort.InferenceSession(str(model), options, providers=["CPUExecutionProvider"])
ffmpeg=shutil.which("ffmpeg")
if not ffmpeg:
    import imageio_ffmpeg
    ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
report = {}
cache = {}
def render(phonemes):
    if phonemes in cache:
        return cache[phonemes]
    missing=set(phonemes)-set(vocab)
    if missing: raise ValueError(f"Missing phonemes: {missing}")
    waveform=session.run(None, {"input_ids":np.array([[0,*[vocab[c] for c in phonemes],0]],dtype=np.int64),"speed":np.array([0.92],dtype=np.float32)})[0][0]
    waveform=np.asarray(waveform,dtype=np.float32).flatten()
    if not np.isfinite(waveform).all() or np.max(np.abs(waveform))<0.02 or not 0.2<len(waveform)/24000<5:
        raise ValueError(f"Invalid audio for {phonemes}: {waveform.shape}")
    # Pad, never trim the onset or end. Normalize peak only, keep within headroom.
    waveform=waveform * (0.82 / np.max(np.abs(waveform)))
    waveform=np.pad(waveform,(2400,3600))
    cache[phonemes]=waveform
    return waveform

for letter,(short,example) in pronunciations.items():
    key=f"{ord(letter):04x}"
    for kind,phonemes in (("full",f"{short} {example}"),("letter",short),("word",example)):
        waveform=render(phonemes)
        # Full names are generated together; distinct clips provide classroom A/B listening.
        file=out / f"{key}-{kind}.mp3"
        raw=out / "temp.wav"
        with wave.open(str(raw),"wb") as f:
            f.setnchannels(1); f.setsampwidth(2); f.setframerate(24000); f.writeframes((waveform*32767).astype("<i2").tobytes())
        subprocess.run([ffmpeg,"-v","error","-y","-i",str(raw),"-codec:a","libmp3lame","-b:a","48k",str(file)],check=True)
        raw.unlink()
        report[file.name]={"phonemes":phonemes,"seconds":round(len(waveform)/24000,3),"sha256":hashlib.sha256(file.read_bytes()).hexdigest()}
        print(file.name,report[file.name]["seconds"],phonemes,flush=True)
(out/"manifest.json").write_text(json.dumps(report,ensure_ascii=False,indent=2))
