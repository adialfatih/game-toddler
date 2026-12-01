# Kelinci Lari — Catatan

## File

| File | Isi |
|---|---|
| `../index.html` | Halaman utama Taman Bermain: daftar semua game |
| `index.html` | Halaman Kelinci Lari: pilih Versi 1 atau Versi 2 |
| `sampul.jpg` | Gambar kartu game di halaman utama |
| `v1.html` | Versi 1: lari ke samping (dibekukan 1 Des 2026) |
| `v2.html` | Versi 2: lari ke depan, 3 jalur (sudah di-upgrade: SUPER, finis, dll) |
| `v2-sebelum-upgrade.html` | Cadangan Versi 2 sebelum upgrade (1 Des 2026) |
| `suara/` | Suara aba-aba, dipakai kedua versi |
| `alat-suara/` | Alat pembuat suara (VoxCPM2) |

## Status

- **Versi 1** (1 Des 2026): sudah dicoba pakai tombol, belum diuji pakai kamera. "Dibekukan" = isi game-nya tidak diubah lagi, tapi tetap bisa dimainkan. Sudah ditambah tombol 🏠 Halaman utama dan pilih pakai tangan.
- **Versi 2** (1 Des 2026): baru dibuat. Sudah dites otomatis di komputer (mode demo dan tombol), belum diuji pakai kamera.

## Versi 2: cara main

Karakter terlihat dari belakang, di tengah layar, persis seperti anak menghadap TV. Jalannya maju sendiri. Ada 3 jalur dan 3 jenis rintangan:

| Rintangan | Gerakan anak | Tombol |
|---|---|---|
| Kayu melintang | **Lompat** | ↑ / OK / Spasi |
| Batu/semak di 2 jalur | **Geser** kiri/kanan ke jalur kosong (ada panah hijau di jalan) | ← → |
| Palang bendera | **Jongkok** | ↓ (tahan) |

- Tiga rintangan pertama selalu urut kayu → batu → bendera, sebagai latihan. Setelah itu acak.
- Saat pertama main, ada penjelasan suara: "Kita lari ke depan ya! Ada batang kayu, lompat…".
- Menabrak tidak membuat kalah: karakter pusing sebentar ("Uups!"), lalu lari lagi.
- Bantuan untuk balita dan anak (level dewasa tanpa bantuan):
  - Lompat kecepatan: karakter melayang lebih lama sampai kayunya lewat.
  - Jongkok sebentar: karakter tetap jongkok sampai benderanya lewat.
  - Sudah di jalur aman: karakter tidak keluar dari jalur itu sebelum batunya lewat, walaupun anak sudah balik ke tengah.
- Deteksi kamera:
  - Geser: posisi badan ke kiri/kanan dari titik awal. Di kamera kecil ada garis putus-putus sebagai batas jalur.
  - Lompat: pinggul naik.
  - Jongkok: bahu turun.
  - Tekan **I** untuk melihat angka deteksi.
- Mode pamer: buka `v2.html#demo`, karakter main sendiri.

### Upgrade Versi 2 (1 Des 2026)

Dibuat dengan panduan skill `game-feel` dari plugin `gamedev@awesome-gamedev-agent-skills`.

- **Bintang pelangi → mode SUPER** (7 detik, kira-kira tiap 20 detik):
  - Karakter bercahaya dengan cincin pelangi.
  - Rintangan yang ditabrak hancur jadi bintang ("DUAR!").
  - Semua makanan dekat tertarik seperti magnet.
  - Ada garis kecepatan dan musiknya jadi cepat.
  - Di level balita/anak, bintangnya ikut tertarik ke karakter, jadi hampir pasti dapat.
- **Wortel emas** (+5): kadang muncul di ujung barisan makanan.
- **Beruntun**: lencana "x7" di kiri atas. Bunyi "ding" makin tinggi tiap makan berturut-turut; tiap 15 beruntun terdengar "Hebat!". Kembali ke 0 kalau tersandung.
- **Garis FINIS** dengan balon di akhir waktu main. Setelah lewat, karakter lompat-lompat gembira dan muncul konfeti.
- Langit pelan-pelan berubah jadi **senja** menjelang akhir.
- **Rasa gerak** ("juice"):
  - Karakter meregang saat lompat dan gepeng saat mendarat.
  - Layar bergoyang sedikit saat menabrak.
  - Ada jeda sekejap saat menghancurkan rintangan.
  - Angka makanan memantul tiap kali bertambah.
  - Goyangan otomatis mati kalau di komputer disetel "kurangi animasi" (reduce motion).
- Musik latar sekarang ada bass-nya.
- Layar akhir menampilkan "beruntun terbaik".

### Jeda (Versi 1 dan 2, 1 Des 2026)

- Tombol **⏸ Jeda** di pojok kanan atas saat hitung mundur dan main. Remote: Back / Esc / P.
- Popup jeda: **Lanjut main**, **Ganti karakter**, **Halaman utama**. Back di popup = lanjut main.
- Anak tidak terlihat 1,2 detik → "Mana kamu?" seperti sebelumnya. Lebih dari **5 detik** (`AWAY_MENU`) → popup jeda muncul sendiri.
- Saat main pakai kamera, pilihan di popup bisa dipilih dengan **kursor tangan**, walau setelan "Pilih pakai tangan" mati. Kamera kecil milik kursor tangan disembunyikan karena game sudah menampilkan kameranya sendiri.

## Cara menjalankan

```
cd /data/adish/testing
python3 -m http.server 8985
```

Lalu buka `http://localhost:8985` di Chrome. Halaman utama **Taman Bermain** berisi semua game; pilih Kelinci Lari, lalu Versi 1 atau Versi 2. Port 8000 di komputer ini sudah dipakai program lain.

- Harus lewat server seperti di atas. Kalau `index.html` dibuka langsung (double-click), suaranya tidak keluar.
- Untuk ke TV: sambungkan laptop ke TV pakai kabel HDMI, webcam dicolok ke laptop.
- Google TV tidak punya Chrome, jadi gamenya tetap jalan di laptop.

## Isi game Versi 1

- Karakter yang bisa dipilih:
  - kelinci dan kelinci coklat (makan wortel)
  - kucing (makan ikan)
  - panda (makan bambu)
- Gerakan di depan kamera:
  - lari di tempat → karakter lari
  - lompat → karakter lompat
- Level kepekaan gerakan: balita, anak, dewasa.
- Suara aba-aba: satu karakter suara (mbak pembawa acara anak yang ceria), dibuat dengan VoxCPM2.
- Reaksi:
  - "Nyam!" saat makan
  - "Yeay!" saat berhasil melewati rintangan
  - "Uups!" saat tersandung
  - "Hebat!" tiap 10 makanan

## Checklist uji coba kamera (nanti)

- [ ] Webcam terbaca di Chrome (izinkan akses kamera).
- [ ] Seluruh badan anak terlihat dari kepala sampai kaki (jarak sekitar 2–3 m).
- [ ] Lari di tempat → karakter lari. Kalau kurang peka, coba level "balita".
- [ ] Lompat → karakter lompat.
- [ ] Orang dewasa bisa ikut memberi contoh (pakai level "dewasa").
- [ ] Suara terdengar jelas lewat speaker TV.

## Ide untuk nanti (belum dikerjakan)

### 1. Game menyebut nama anak di akhir permainan

Tempat filenya sudah disiapkan: `suara/nama-1.mp3`. Pilihan cara:

- **a. Rekam sendiri pakai HP.** Voice note WhatsApp juga bisa. Nanti Claude yang merapikan:
  - menghilangkan noise (dengung, desis kipas/AC, suara jalanan)
  - memotong jeda kosong di awal dan akhir
  - menyamakan volume dengan suara lain di game
  - memasang hasilnya sebagai `suara/nama-1.mp3`

  Tips merekam:
  - di ruangan yang tenang
  - HP sekitar sejengkal dari mulut
  - bicara dengan semangat, misalnya "Hore, [nama] hebat!"
  - rekam 2–3 kali supaya bisa dipilih yang terbaik
- **b. Tanpa merekam.** Cukup sebutkan nama anaknya, dibuatkan dengan suara mbak pembawa acara yang sama.
- **c. Seluruh game pakai suara ayah/ibu.**
  - Rekam sekitar 10–20 detik bicara bebas yang ceria.
  - VoxCPM meniru suaranya, lalu semua aba-aba dibuat ulang dengan suara itu.
  - Hasil tirunya tidak 100% mirip, tapi biasanya cukup dikenali.

### 2. Suara yang masih bisa disempurnakan

"Lompat!" (versi pendek) dan "Hore, berhasil!" dibuang karena terdengar tidak jelas setelah 3 kali dicoba. Yang tersisa:

- lompat: "Ayo lompat!", "Hup! Lompat!"
- yeay: "Yeay!", "Wiii, tinggi sekali!"

## Daftar file suara (`suara/`)

Game memuat `nama-1.mp3`, `nama-2.mp3`, … berurutan dan berhenti di nomor yang tidak ada. Jadi nomornya harus urut tanpa lompatan.

| Kunci | Kapan diputar | Isi |
|---|---|---|
| tiga, dua, satu | hitung mundur | Tiga! Dua! Satu! |
| ayo-1..3 | mulai main, atau saat anak diam | Ayo lari! / Ayo, lari yang kencang! / Lari, lari, lari! |
| lompat-1..2 | rintangan mendekat | Ayo lompat! / Hup! Lompat! |
| ups-1..3 | tersandung | Uups! / Aduh, tersandung! / Uups! Tidak apa-apa, ayo lagi! |
| hebat-1..3 | tiap 10 makanan | Hebat! / Pintar sekali! / Wah, keren! |
| nyam-1..3 | kadang saat makan | Nyam nyam! / Hmm, enak! / Nyam! |
| yeay-1..2 | kadang setelah lewat rintangan | Yeay! / Wiii, tinggi sekali! |
| berdiri-1 | kalibrasi | Halo! Berdiri di depan kamera ya! |
| mana-1 | anak tidak terlihat kamera | Lho, mana kamu? Berdiri di depan kamera ya! |
| selesai-1 | akhir permainan | Horee! Selesai! Kamu hebat sekali! |
| kiri-1..2 (v2) | batu, jalur kosong di kiri | Ayo, ke kiri! / Geser ke kiri! |
| kanan-1..2 (v2) | batu, jalur kosong di kanan | Geser ke kanan! / Ayo, ke kanan! |
| jongkok-1..3 (v2) | palang bendera | Jongkok! / Ayo, jongkok! / Awas kepala, jongkok! |
| mulai-1 (v2) | awal main pertama | Kita lari ke depan ya! Ada batang kayu, lompat… |
| nama-1 | setelah "selesai" (opsional) | belum ada |

## Membuat ulang suara (catatan teknis)

Alatnya ada di folder `alat-suara/`:

- `gen.py`: pembuat suara VoxCPM2. Sudah dimodifikasi supaya muat di RAM 14 GB (bf16, model dimuat per bagian).
- `set.json`: daftar kalimat dan gaya emosinya (v1). `v2.json` / `v2b.json`: kalimat tambahan v2.
- `suara-dasar.wav`: contoh suara karakter. Semua kalimat meniru suara ini supaya konsisten.
- `asr.py`: cek pelafalan pakai Whisper (faster-whisper).

Instalasi ulang (lingkungan lama ada di folder sementara yang bisa terhapus):

```
python3 -m venv vox && vox/bin/pip install voxcpm
python3 -m venv venv && venv/bin/pip install faster-whisper
```

Langkah-langkah:

1. Jalankan dari folder `kelinci-lompat`: `vox/bin/python alat-suara/gen.py alat-suara/set.json keluaran/`.
   - Hanya pakai CPU, sekitar 10–20 detik per kalimat.
   - Klip yang sudah ada dilewati, kecuali diberi `"force": true`.
2. Cek pelafalan: `venv/bin/python alat-suara/asr.py keluaran/*.wav`.
3. Ubah ke mp3:

   ```
   ffmpeg -nostdin -i X.wav -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-14:TP=-1" -ar 44100 -b:a 96k suara/X.mp3
   ```

Tips:

- Kata yang sering salah dibaca, tulis sesuai bunyinya. Contoh: "Uups!", bukan "Ups!", supaya tidak dieja U-P-S.
