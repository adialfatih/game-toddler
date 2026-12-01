# Generator VoxCPM2 hemat RAM: bangun model langsung bf16 + muat bobot per-tensor (lazy)
import sys, json, time, os
from collections.abc import MutableMapping
import torch, soundfile as sf
from safetensors import safe_open
import voxcpm.model.voxcpm2 as V

class LazySD(MutableMapping):
    def __init__(self, path):
        self.f = safe_open(path, framework="pt", device="cpu"); self.keys_ = list(self.f.keys()); self.extra = {}
    def __getitem__(self, k): return self.extra[k] if k in self.extra else self.f.get_tensor(k)
    def __setitem__(self, k, v): self.extra[k] = v
    def __delitem__(self, k): self.extra.pop(k)
    def __iter__(self): yield from self.keys_; yield from self.extra
    def __len__(self): return len(self.keys_) + len(self.extra)

V.load_file = lambda path, device="cpu": LazySD(path) if path.endswith("model.safetensors") else __import__("safetensors.torch").torch.load_file(path, device=device)

def lazy_load_state_dict(self, sd, strict=False, assign=False):
    tgt = dict(self.named_parameters()); tgt.update(dict(self.named_buffers()))
    n = 0
    with torch.no_grad():
        for k in list(sd.keys()):
            if k in tgt:
                t = sd[k]; tgt[k].copy_(t.to(tgt[k].dtype)); del t; n += 1
    print("loaded tensors:", n, "of", len(tgt), file=sys.stderr)
    return None
V.VoxCPM2Model.load_state_dict = lazy_load_state_dict

_orig_init = V.VoxCPM2Model.__init__
def bf16_init(self, *a, **kw):
    prev = torch.get_default_dtype(); torch.set_default_dtype(torch.bfloat16)
    try: _orig_init(self, *a, **kw)
    finally: torch.set_default_dtype(prev)
V.VoxCPM2Model.__init__ = bf16_init

from voxcpm import VoxCPM
torch.set_num_threads(os.cpu_count())
jobs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
t = time.time()
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, optimize=False)
print("loaded", round(time.time() - t), "s", flush=True)
sr = model.tts_model.sample_rate
for j in jobs:
    if os.path.exists(f"{out}/{j['name']}.wav") and not j.get('force'): continue
    t = time.time()
    kw = {'reference_wav_path': j['ref']} if j.get('ref') else {}
    wav = model.generate(text=f"({j['voice']}){j['text']}", cfg_value=j.get('cfg', 2.0), inference_timesteps=j.get('steps', 10), **kw)
    sf.write(f"{out}/{j['name']}.wav", wav, sr)
    print(j['name'], round(time.time() - t, 1), "s ->", round(len(wav) / sr, 2), "sec audio", flush=True)
print("ALL DONE", flush=True)
