import sys, glob
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
for f in sorted(sys.argv[1:]):
    segs, info = m.transcribe(f, language="id", beam_size=5)
    print(f.split('/')[-1], "=>", " ".join(s.text.strip() for s in segs))
