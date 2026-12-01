/* =====================================================================
   tangan.js — kursor tangan untuk memilih menu pakai kamera (Taman Bermain)

   Cara kerja:
   - Kamera membaca posisi tangan yang diangkat (AI MediaPipe Pose).
   - Tangan besar di layar mengikuti gerakan tangan anak.
   - Tahan tangan di atas pilihan ±1,5 detik → lingkaran penuh → "ting!" → terpilih.

   Pemakaian di halaman:
   - Tandai yang boleh dipilih dengan atribut  data-tangan  (tombol / link / kartu).
   - Halaman biasa (kamera dibuka sendiri oleh tangan.js):
       import { createHand, handOn } from './tangan.js';
       if (handOn()) createHand({ standalone: true });
   - Game yang sudah punya kamera + AI sendiri (mode "disuapi"):
       const hand = createHand({ video });       // tiap frame:
       hand.setActive(lagiDiMenu); hand.feed(landmarks);

   Setelan nyala/mati disimpan di browser (localStorage 'tb_tangan'), berlaku
   untuk semua halaman di localhost:8985.
   ===================================================================== */

const MP_VER = '0.10.14';
const MP_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}/vision_bundle.mjs`;
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}/wasm`;
const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

// --- angka yang bisa disetel ---
const DWELL = 1.5;        // detik menahan tangan sampai terpilih
const COOLDOWN = 1.2;     // detik jeda setelah memilih
const LOST_GRACE = 0.5;   // detik tangan boleh "hilang" sebelum kursor disembunyikan
const SMOOTH = 11;        // makin besar makin cepat mengikuti (makin kecil makin halus)
const MAG = 0.035;        // kotak pilihan diperbesar sekian × tinggi layar (lebih mudah kena)
const INK = '#3b2a20';

export const handOn = () => { try { return localStorage.getItem('tb_tangan') === '1'; } catch (e) { return false; } };
export const setHandOn = v => { try { localStorage.setItem('tb_tangan', v ? '1' : '0'); } catch (e) {} };

let AC = null;
function tone(f, dur, vol = 0.12, delay = 0, type = 'triangle') {
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume().catch(() => {});
    const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.05);
  } catch (e) {}
}
function soundOn() { try { const v = localStorage.getItem('kl_sound'); return v == null || JSON.parse(v) !== false; } catch (e) { return true; } }

export function createHand(opts = {}) {
  const standalone = !!opts.standalone;
  let video = opts.video || null;
  const getTargets = opts.targets || (() => [...document.querySelectorAll('[data-tangan]')].filter(el => el.offsetParent !== null && !el.disabled));

  // --- lapisan gambar di atas halaman ---
  const style = document.createElement('style');
  style.textContent = `.tangan-hover{transform:translateY(-8px) scale(1.04)!important;outline:8px solid #ffd84a!important;outline-offset:5px!important;transition:transform .15s!important}
  #tanganLayer{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999}`;
  document.head.appendChild(style);
  const cv = document.createElement('canvas'); cv.id = 'tanganLayer'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const resize = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener('resize', resize); resize();

  const S = { info: false, fps: 0, nDet: 0, fpsT: performance.now(), dbg: '', active: true, status: standalone ? 'Menyalakan kamera…' : '', err: '', errT: 0,
    lm: null, side: 0, seen: false, lostT: 9, x: W / 2, y: H / 2, tx: W / 2, ty: H / 2,
    target: null, p: 0, cool: 0, flash: 0, lastT: performance.now(), person: false };

  // --- posisi tangan dari titik tubuh ---
  // 11/12 bahu, 15/16 pergelangan, 19/20 telunjuk, 23/24 pinggul (kiri/kanan si anak)
  const v2 = p => p ? (p.visibility ?? 1).toFixed(2) : '-';
  function readHand(lm) {
    const vis = i => lm && lm[i] && (lm[i].visibility ?? 1) > 0.5;
    S.dbg = lm ? `bahu kiri ${v2(lm[11])} kanan ${v2(lm[12])} | pergelangan kiri ${v2(lm[15])} kanan ${v2(lm[16])} | pinggul ${v2(lm[23])}` : 'tidak ada orang terdeteksi';
    S.person = !!(lm && vis(11) && vis(12));
    if (!S.person) return false;
    const shY = (lm[11].y + lm[12].y) / 2;
    const hipY = vis(23) && vis(24) ? (lm[23].y + lm[24].y) / 2 : shY + 0.25;
    const T = Math.max(0.05, hipY - shY), sw = Math.max(0.03, Math.abs(lm[11].x - lm[12].x));
    const raised = s => { const w = s ? 16 : 15; return vis(w) && lm[w].y < hipY - 0.3 * T; };
    S.dbg += ` | terangkat kiri ${raised(0) ? 'YA' : 'tidak'} kanan ${raised(1) ? 'YA' : 'tidak'}`;
    // pakai tangan yang diangkat; kalau dua-duanya, yang lebih tinggi (tetap pakai yang lama kalau masih terangkat)
    let side = S.side;
    if (!raised(side)) side = 1 - side;
    if (!raised(side)) return false;
    if (raised(1 - side) && lm[1 - side ? 16 : 15].y < lm[side ? 16 : 15].y - 0.4 * T) side = 1 - side;
    S.side = side;
    const w = lm[side ? 16 : 15], ix = lm[side ? 20 : 19], sh = lm[side ? 12 : 11];
    const px = vis(side ? 20 : 19) ? (w.x + ix.x) / 2 : w.x, py = vis(side ? 20 : 19) ? (w.y + ix.y) / 2 : w.y;
    // kotak gerak di sekitar bahu tangan itu (dicerminkan: kanan anak = kanan layar)
    const mx = 1 - px, mS = 1 - sh.x, out = side ? 1 : -1;
    const cx = mS + out * 0.35 * sw, hw = 1.05 * sw;
    const top = sh.y - 0.95 * T, bot = sh.y + 0.65 * T;
    const u = Math.min(1, Math.max(0, (mx - (cx - hw)) / (2 * hw)));
    const v = Math.min(1, Math.max(0, (py - top) / (bot - top)));
    S.tx = u * W; S.ty = v * H;
    return true;
  }

  function hitTest() {
    let best = null, bd = 1e9;
    const m = MAG * H;
    for (const el of getTargets()) {
      const r = el.getBoundingClientRect(), extra = el === S.target ? m * 1.8 : m;   // yang sedang dipilih lebih "lengket"
      if (S.x < r.left - extra || S.x > r.right + extra || S.y < r.top - extra || S.y > r.bottom + extra) continue;
      const d = Math.hypot(S.x - (r.left + r.right) / 2, S.y - (r.top + r.bottom) / 2);
      if (d < bd) { bd = d; best = el; }
    }
    return best;
  }
  function setTarget(el) {
    if (el === S.target) return;
    if (S.target) S.target.classList.remove('tangan-hover');
    S.target = el; S.p = 0;
    if (el) { el.classList.add('tangan-hover'); try { el.focus({ preventScroll: true }); } catch (e) {} if (soundOn()) tone(660, 0.08, 0.06); }
  }
  function select(el) {
    S.cool = COOLDOWN; S.p = 0; S.flash = 1;
    if (soundOn()) { tone(988, 0.12, 0.16); tone(1319, 0.22, 0.14, 0.08); }
    setTimeout(() => el.click(), 120);
  }

  function step() {
    const now = performance.now(), dt = Math.min(0.1, (now - S.lastT) / 1000); S.lastT = now;
    S.cool = Math.max(0, S.cool - dt); S.flash = Math.max(0, S.flash - dt * 3); S.errT = Math.max(0, S.errT - dt);
    const ok = S.active && readHand(S.lm);
    if (ok) {
      if (!S.seen) { S.x = S.tx; S.y = S.ty; }   // baru muncul: langsung di posisi tangan
      S.seen = true; S.lostT = 0;
      const k = 1 - Math.exp(-dt * SMOOTH);
      S.x += (S.tx - S.x) * k; S.y += (S.ty - S.y) * k;
    } else S.lostT += dt;
    if (S.lostT > LOST_GRACE || !S.active) { S.seen = false; setTarget(null); }
    if (S.seen) {
      const el = hitTest();
      setTarget(el);
      if (el && S.cool <= 0 && S.lostT === 0) { S.p += dt / DWELL; if (S.p >= 1) select(el); }
      else if (!el) S.p = 0;
    }
    draw();
  }

  // --- gambar ---
  function handIcon(x, y, r, tilt) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, r * 0.09); ctx.strokeStyle = INK;
    const finger = (fx, len, w, a) => { ctx.save(); ctx.translate(fx * r, -0.15 * r); ctx.rotate(a); ctx.beginPath(); ctx.roundRect(-w * r / 2, -len * r, w * r, len * r + 0.2 * r, w * r / 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.restore(); };
    finger(-0.42, 0.75, 0.24, -0.12); finger(-0.14, 0.95, 0.25, -0.03); finger(0.15, 0.9, 0.25, 0.04); finger(0.42, 0.7, 0.23, 0.14);
    ctx.save(); ctx.translate(-0.55 * r, 0.25 * r); ctx.rotate(-0.9); ctx.beginPath(); ctx.roundRect(-0.13 * r, -0.6 * r, 0.27 * r, 0.7 * r, 0.13 * r); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.roundRect(-0.58 * r, -0.3 * r, 1.16 * r, 0.95 * r, 0.35 * r); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0.2 * r, 0.3 * r, 0.22 * r, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffd0b0'; ctx.fill();
    ctx.restore();
  }
  function pill(txt, y, col = '#fff') {
    const fs = Math.round(H * 0.04);
    ctx.font = `800 ${fs}px "Baloo 2","Comic Sans MS",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(txt).width + fs * 1.6, h = fs * 1.7;
    ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = 'rgba(59,42,32,.82)'; ctx.fill();
    ctx.fillStyle = col; ctx.fillText(txt, W / 2, y + fs * 0.05);
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!S.active) return;
    if (S.info) {   // tekan I: angka deteksi (untuk orang tua)
      const lines = [`AI: ${landmarker || !standalone ? 'siap' : 'belum siap'} | fps ${S.fps}`, ...(S.dbg || '').split(' | ')];
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(10, 10, 520, lines.length * 24 + 14);
      ctx.font = '600 16px ui-monospace,Menlo,monospace'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      lines.forEach((l, i) => ctx.fillText(l, 20, 18 + i * 24));
    }
    // kamera kecil di pojok kanan bawah (untuk orang tua melihat deteksi)
    if (api.preview && video && video.readyState >= 2) {
      const ph = Math.round(H * 0.17), pw = ph * (video.videoWidth / video.videoHeight || 4 / 3), x = W - pw - H * 0.025, y = H - ph - H * 0.025;
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, pw, ph, ph * 0.08); ctx.clip();
      ctx.translate(x + pw, y); ctx.scale(-1, 1); ctx.drawImage(video, 0, 0, pw, ph); ctx.restore();
      if (S.seen && S.lm) { const w = S.lm[S.side ? 16 : 15]; ctx.beginPath(); ctx.arc(x + (1 - w.x) * pw, y + w.y * ph, ph * 0.06, 0, Math.PI * 2); ctx.fillStyle = '#ffd84a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
      ctx.beginPath(); ctx.roundRect(x, y, pw, ph, ph * 0.08); ctx.lineWidth = 4; ctx.strokeStyle = S.seen ? '#3bd16f' : INK; ctx.stroke();
    }
    if (S.errT > 0) pill(S.err, H * 0.93, '#ffb3a8');
    else if (S.status) pill(S.status, H * 0.93);
    else if (!S.seen) pill(S.person ? 'Angkat tangan untuk memilih ✋' : 'Berdiri di depan kamera, lalu angkat tangan', H * 0.93, '#ffe9a8');
    if (!S.seen) return;
    const r = H * 0.065;
    // lingkaran tunggu
    if (S.target) {
      ctx.beginPath(); ctx.arc(S.x, S.y, r * 1.45, 0, Math.PI * 2); ctx.lineWidth = r * 0.32; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
      if (S.p > 0) { ctx.beginPath(); ctx.arc(S.x, S.y, r * 1.45, -Math.PI / 2, -Math.PI / 2 + S.p * Math.PI * 2); ctx.lineCap = 'round'; ctx.strokeStyle = '#3bd16f'; ctx.stroke(); ctx.lineCap = 'butt'; }
    }
    if (S.flash > 0) { ctx.beginPath(); ctx.arc(S.x, S.y, r * (1.5 + (1 - S.flash) * 1.5), 0, Math.PI * 2); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,216,74,${S.flash})`; ctx.stroke(); }
    const bob = S.target ? Math.sin(performance.now() / 120) * 0.04 : 0;
    handIcon(S.x, S.y + r * 0.2, r * (1 + bob), (S.side ? 0.15 : -0.15));
  }

  // --- mode mandiri: buka kamera + AI sendiri ---
  let stream = null, landmarker = null, lastVT = -1, running = true;
  async function boot() {
    try {
      video = document.createElement('video'); video.muted = true; video.playsInline = true;
      Object.assign(video.style, { position: 'fixed', width: '2px', height: '2px', opacity: '0', pointerEvents: 'none', left: '0', top: '0' });
      document.body.appendChild(video);
      let cam = ''; try { cam = JSON.parse(localStorage.getItem('kl_cam') || '""'); } catch (e) {}
      const base = { width: { ideal: 640 }, height: { ideal: 480 } };
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: cam ? { ...base, deviceId: { exact: cam } } : { ...base, facingMode: 'user' } }); }
      catch (e) { if (!cam) throw e; stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: base }); }
      video.srcObject = stream; await video.play();
      S.status = 'Memuat AI pendeteksi gerak…';
      const vision = await import(MP_URL);
      const files = await vision.FilesetResolver.forVisionTasks(WASM_URL);
      const o = d => ({ baseOptions: { modelAssetPath: MODEL_URL, delegate: d }, runningMode: 'VIDEO', numPoses: 1 });
      try { landmarker = await vision.PoseLandmarker.createFromOptions(files, o('GPU')); }
      catch (e) { landmarker = await vision.PoseLandmarker.createFromOptions(files, o('CPU')); }
      S.status = '';
    } catch (e) {
      console.warn(e); S.status = '';
      S.err = e && e.name === 'NotAllowedError' ? 'Izin kamera ditolak. Pakai remote dulu ya.' : 'Kamera belum bisa dipakai. Pakai remote dulu ya.'; S.errT = 8;
    }
  }
  function loop() {
    if (!running) return;
    if (landmarker && video.readyState >= 2 && video.currentTime !== lastVT) {
      lastVT = video.currentTime;
      try { const r = landmarker.detectForVideo(video, performance.now()); S.lm = (r.landmarks && r.landmarks[0]) || null; S.nDet++; } catch (e) { console.warn(e); }
    }
    if (api.fake) S.lm = api.fake;   // uji coba tanpa orang di depan kamera
    if (performance.now() - S.fpsT > 1000) { S.fps = S.nDet; S.nDet = 0; S.fpsT = performance.now(); }
    step(); requestAnimationFrame(loop);
  }
  addEventListener('keydown', e => { if ((e.key === 'i' || e.key === 'I') && document.activeElement?.tagName !== 'INPUT') { S.info = !S.info; if (!standalone) S.fps = '-'; } });
  if (standalone) {
    boot(); requestAnimationFrame(loop);
    addEventListener('pagehide', () => { running = false; if (stream) stream.getTracks().forEach(t => t.stop()); });
  }

  const api = {
    feed(lm) { S.lm = api.fake || lm; step(); },                       // mode disuapi: panggil tiap frame
    setActive(on) { if (on === S.active) return; S.active = on; if (!on) { setTarget(null); S.seen = false; ctx.clearRect(0, 0, W, H); } },
    error(msg) { S.err = msg; S.errT = 8; },
    state: S,
    fake: null,   // uji coba: isi dengan titik tubuh palsu
    preview: true,   // false = sembunyikan kamera kecil (kalau game sudah menampilkan kameranya sendiri)
  };
  window.tangan = api;   // untuk uji coba / debug di konsol
  return api;
}
