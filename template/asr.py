import sys, re, json, wave, numpy as np, sherpa_onnx
from multiprocessing import Pool
wav, silf, out = sys.argv[1:4]
M='/tmp/asr/sherpa-onnx-whisper-base.en/base.en-'
w=wave.open(wav); sr=w.getframerate(); audio=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768; dur=len(audio)/sr
vals=[float(x.split()[1]) for x in open(silf)]
sil=[(vals[i],vals[i+1] if i+1<len(vals) else dur) for i in range(0,len(vals),2)]
# speech segments between silences
cuts=[0.0]; mids=[]
for a,b in sil: mids.append(((a+b)/2,b-a))
# greedy chunking: chunk ends at a silence midpoint, target 4-14s
chunks=[]; start=0.0
cand=[m for m in mids if m[0]>0.5]
i=0
while start<dur-0.3:
    best=None
    for m,l in cand:
        if m<=start+1.5: continue
        if m>start+14: break
        score=l + (0.3 if m-start>4 else 0)
        if best is None or score>best[1] or (m-start)<6: best=(m,score) if (best is None or score>=best[1]) else best
    end=best[0] if best else min(dur,start+14)
    chunks.append((start,end)); start=end
def init():
    global rec
    rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',language='en',task='transcribe',num_threads=1)
def dec(c):
    s,e=c; st=rec.create_stream(); st.accept_waveform(sr,audio[int(s*sr):int(e*sr)]); rec.decode_stream(st)
    return {'start':round(s,2),'end':round(e,2),'text':st.result.text.strip()}
with Pool(4,initializer=init) as p: res=p.map(dec,chunks,chunksize=4)
json.dump(res,open(out,'w'),indent=0)
print(len(res))
