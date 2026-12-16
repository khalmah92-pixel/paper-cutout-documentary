import sys, wave, numpy as np, sherpa_onnx
M='/tmp/asr/sherpa-onnx-whisper-base.en/base.en-'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',language='en',task='transcribe',num_threads=4)
w=wave.open(sys.argv[1]); sr=16000; a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
for win in sys.argv[2:]:
  s,e=map(float,win.split('-')); st=rec.create_stream(); st.accept_waveform(sr,a[int(s*sr):int(e*sr)]); rec.decode_stream(st); print(win, st.result.text)
