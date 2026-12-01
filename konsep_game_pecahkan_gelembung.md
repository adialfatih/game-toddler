# BUBBLE POP --- Taman Gelembung Ajaib

## Game Design Document (GDD) & panduan implementasi AI Agent

Versi 1.0 · Target Android TV · Usia 3 tahun · Landscape 16:9 · Single player

> Status: konsep usulan, bukan implementasi yang sudah diuji. Nama, gaya 3D, angka tuning dan pilihan teknis merupakan keputusan desain awal yang dapat diubah. Gunakan sistem kamera dari Bunny Run yang sudah berjalan; engine dan perangkat TV belum diketahui.

## 1. Visi permainan

Anak memasuki taman ajaib bersama Bubu, seekor beruang kecil yang suka meniup gelembung. Anak menggerakkan tangan di udara untuk menyentuh gelembung virtual. Setiap sentuhan memicu kejutan yang menyenangkan. Tidak ada musuh, hukuman, nyawa, peringkat, iklan, atau game over. Tujuannya adalah eksplorasi gerak, koordinasi mata-tangan, pengenalan warna dan kegembiraan.

**Core loop:** lihat gelembung → raih dengan tangan → gelembung pecah → efek visual dan suara → Bubu bereaksi → gelembung baru muncul.

## 2. Pilar desain

-   Satu aksi utama: sentuh gelembung dengan tangan kiri atau kanan, tanpa perlu melompat atau berjalan mendekati TV.
-   Respons langsung, toleransi gerak tinggi, tidak menuntut presisi jari.
-   Instruksi suara bahasa Indonesia dan demonstrasi karakter; tidak membutuhkan kemampuan membaca.
-   Dunia hangat, bentuk membulat, gerakan lembut, tidak ada kilatan cepat atau suara mengejutkan.
-   Sesi pendek 2--3 menit secara default; orang tua dapat mengakhiri kapan saja. Tidak ada autoplay sesi berikutnya.

## 3. Karakter dan art bible

### Bubu --- beruang penjaga taman (maskot utama)

-   Siluet: kepala bulat besar sekitar 45% tinggi karakter, badan berbentuk buah pir, telinga bulat, kaki pendek, tangan membulat tanpa jari realistis. Tinggi model 1 unit; proporsi konsisten di seluruh aset.
-   Bulu warna madu #D9A46F, moncong dan perut krem #FFF0D6, hidung cokelat #795548, mata oval cokelat gelap #47352E dengan highlight kecil, pipi peach #F5A7A0.
-   Aksesori tetap: overall biru langit #83C9F4 dengan dua kancing kuning #FFD36A. Tanpa sepatu. Jangan mengganti pakaian atau proporsi antar animasi.
-   Ekspresi: senyum kecil, mata ramah, alis lembut. Hindari gigi tajam, mata terlalu realistis atau ekspresi sedih saat anak tidak berhasil.
-   Material: stylized soft toy, matte, roughness 0.65--0.85, tanpa simulasi bulu berat. Bentuk sederhana, bevel lembut, tidak photorealistic.
-   Posisi: bagian bawah kiri layar, sekitar 15--20% tinggi layar; tidak menutupi zona gelembung.
-   Animasi: idle breathing (3 detik loop), blink (sesekali), wave (1.5 detik), blow_bubble (2 detik), demonstrate_reach (2 detik), happy_clap (1.2 detik), giggle (1 detik), goodbye (2 detik). Tidak perlu reaksi setiap pop jika mengganggu.

### Pipi --- kupu-kupu pendamping

Badan lavender #B6A0E8, sayap peach dan kuning, mata kecil ramah. Muncul sebagai kejutan singkat dari gelembung spesial, terbang perlahan lalu keluar. Tidak menjadi target yang harus dikejar.

### Karakter kejutan

Anak burung kuning, katak mint, lebah bulat tanpa sengat terlihat. Masing-masing memiliki siluet sederhana, ekspresi ramah dan animasi 1--2 detik. MVP cukup Bubu dan Pipi.

## 4. Palet warna dan visual identity

  Token           HEX       Penggunaan
  --------------- --------- ----------------------
  Sky             #BDE8FF   Langit
  Cloud           #FFFDF5   Awan
  Grass           #A8DFA0   Rumput
  Leaf            #72BD87   Daun
  Bubble blue     #78C9F5   Gelembung biru
  Bubble pink     #F6A9C8   Gelembung merah muda
  Bubble yellow   #FFD36A   Gelembung kuning
  Bubble purple   #BBA5EF   Gelembung ungu
  Bubble mint     #83DCC5   Gelembung hijau
  Text            #35445A   Teks UI
  Cream           #FFF7E8   Panel

Gunakan latar pastel dengan saturasi lebih rendah daripada target. Gelembung memiliki outline kontras, highlight putih melengkung dan isi semi-transparan; jangan terlalu transparan sehingga sulit terlihat. Warna bukan satu-satunya pembeda: gelembung spesial memiliki ikon bintang/bunga. Font Nunito Rounded/Nunito Bold atau font rounded berlisensi sesuai distribusi; fallback sans-serif. Teks utama 48--64 px pada canvas 1920×1080, label 32--40 px. Uji keterbacaan dari sofa.

## 5. Environment dan kamera game

Taman 3D stylized seperti mainan: bukit membulat, pohon berbentuk permen kapas, bunga besar, jamur kecil, awan lembut, pagar kayu pendek di kejauhan. Foreground sederhana; jangan menaruh dekorasi ramai di area target. Langit gradient biru ke krem, pencahayaan siang lembut, bayangan baked atau blob shadow. Kamera virtual orthographic atau perspektif rendah yang tetap; tidak berputar, zoom mendadak, atau camera shake. Parallax ringan opsional. Gelembung dirender pada plane gameplay yang konsisten terhadap koordinat layar. UI tetap 2D.

## 6. Layout Android TV

Canvas referensi 1920×1080, 16:9, scalable ke resolusi aktual. Safe margin 5% pada setiap sisi untuk overscan. Koordinat dinormalisasi 0--1, origin kiri atas.

``` text
┌──────────────────────────────────────────────────────────┐
│  BUBBLE POP       ★ ★ ★                  [Jeda / Remote] │
│                                                          │
│         ○           ○          ○                         │
│                ✧           ○         ○                   │
│            [jejak tangan kiri] [jejak tangan kanan]      │
│                                                          │
│  Bubu melambaikan tangan             bunga & rumput      │
└──────────────────────────────────────────────────────────┘
```

Zona target awal x=0.22--0.85, y=0.20--0.78, kemudian dibatasi oleh jangkauan tangan anak yang terkalibrasi. HUD minimal, bintang sebagai perayaan bukan skor kompetitif. Tidak ada feed kamera permanen; preview hanya di setup orang tua. Dua cursor berbentuk bintang kecil atau sarung tangan transparan menunjukkan posisi tangan, dengan trail pendek. Jangan tampilkan skeleton pada gameplay.

## 7. Alur layar

1.  **Home:** Bubu melambai, judul besar, tombol Mulai dan Pengaturan Orang Tua. Semua menu mendukung D-pad, OK, Back; fokus terlihat jelas.
2.  **Setup kamera:** izin kamera, status koneksi, preview mirror, panduan posisi tubuh, instruksi orang tua untuk menyiapkan ruang kosong. Kalibrasi tangan dalam posisi nyaman; dapat diulang lewat remote. Jangan meminta anak meraih ekstrem.
3.  **Tutorial:** satu gelembung besar di posisi mudah. Bubu mencontohkan gerakan dan berkata "Ayo sentuh gelembungnya!". Tidak ada timer gagal. Jika perlu, orang tua membantu.
4.  **Gameplay:** gelembung muncul perlahan, anak bebas memecahkan. Instruksi suara hanya sesekali.
5.  **Pause:** hentikan timer, spawn, musik dan deteksi aksi. Resume atau kembali melalui remote. Tracking hilang memicu pause otomatis dengan instruksi lembut.
6.  **Celebration:** Bubu dan Pipi melambaikan tangan, bunga mekar, "Wah, seru sekali! Terima kasih sudah bermain." Tampilkan jumlah gelembung hanya sebagai informasi opsional orang tua. Pilihan selesai atau main lagi melalui orang tua.

## 8. Mekanisme gelembung

  Jenis     Tampilan                     Respons                     Bobot spawn awal
  --------- ---------------------------- ------------------------- ------------------
  Normal    Biru/pink/kuning/mint/ungu   Pop lembut + 6 partikel                  75%
  Bintang   Ikon bintang emas            Bintang berkilau lembut                  15%
  Bunga     Ikon bunga                   Bunga mekar                               7%
  Kejutan   Ikon kupu-kupu               Pipi muncul                               3%

MVP boleh hanya normal dan bintang (85/15). Semua jenis sama mudahnya. Gelembung yang tidak tersentuh menghilang perlahan tanpa penalti. Jangan membuat reward langka sebagai pendorong sesi berkepanjangan.

### Parameter awal (tuning, bukan standar klinis)

  Parameter             Nilai awal
  --------------------- --------------------------------------
  Durasi sesi aktif     150 detik
  Jumlah target aktif   1--3 awal, maksimum 5
  Diameter target       120--200 px pada 1080p
  Interval spawn        1.5--2.5 detik
  Kecepatan drift       20--55 px/detik
  Umur target           7--12 detik
  Toleransi collision   radius target × 1.15 + radius cursor
  Animasi pop           0.25--0.45 detik
  Cooldown per tangan   100--150 ms

Spawn target dalam area nyaman yang dapat diraih tanpa berpindah tempat. Hindari overlap target, HUD, karakter, dan posisi cursor saat spawn. Gelembung bergerak naik perlahan dengan sinus horizontal kecil; tidak mengejar anak atau keluar dari zona jangkauan sebelum fade. Satu gelembung hanya boleh pop sekali, walau kedua tangan menyentuh bersamaan.

## 9. Mode permainan

-   **Free Pop (MVP):** semua warna boleh dipecahkan; tanpa target angka atau syarat.
-   **Kenali Warna:** Bubu menyebut warna dan menyorot target dengan ikon; warna lain tetap boleh dipecahkan. Jangan menghukum kesalahan.
-   **Taman Bunga:** setiap pop menumbuhkan bunga; taman berubah secara visual.
-   **Musik Gelembung:** setiap warna memainkan nada pendek harmonis, dengan batas polifoni.
-   **Hewan Lucu:** gelembung memperlihatkan hewan dan menyebut namanya.

Mode tambahan setelah MVP stabil. Tidak ada mode kecepatan ekstrem.

## 10. Motion tracking dan arsitektur

Gunakan adapter untuk sistem kamera Bunny Run yang sudah terbukti. Jika perlu alternatif, evaluasi MediaPipe Pose Landmarker atau MoveNet TFLite sesuai kompatibilitas TV. Wrist landmarks cukup untuk MVP; hand tracking jari bukan persyaratan. MediaPipe Pose: wrist 15/16, shoulder 11/12, elbow 13/14. MoveNet memakai indeks berbeda; adapter harus memetakan ke nama semantik.

``` text
USB camera / existing camera adapter
  → frame capture (timestamp)
  → local pose inference
  → confidence gate + smoothing
  → mirror / crop transform + calibration
  → left/right hand cursors
  → swept collision detection
  → bubble state + reward events
  → renderer + audio
```

-   Pastikan mirror diterapkan tepat sekali. Jika input belum mirror, x'=1-x; perhitungkan letterbox/crop sebelum mapping ke layar. Uji tangan kanan bergerak ke kanan layar seperti cermin.
-   Kalibrasi posisi netral dan jangkauan nyaman masing-masing tangan; jangan menggunakan batas layar penuh sebagai asumsi jangkauan. Simpan profil lokal tanpa foto. Gunakan margin ke dalam area jangkauan.
-   Confidence awal 0.5--0.6 bila model menyediakan nilai tersebut. Tolak titik tidak valid atau frame kedaluwarsa. Smoothing EMA alpha awal 0.35--0.55; sesuaikan agar cursor tidak bergetar atau tertinggal.
-   Collision menggunakan segmen antara posisi cursor sebelumnya dan saat ini agar target tidak terlewat pada FPS rendah; reset segmen setelah kehilangan tracking agar tidak terjadi pop palsu. Tangan diam tidak memecahkan target yang baru muncul di atasnya; perlukan gerakan kecil atau masuk ulang ke target.
-   Tracking hilang \>0.5 detik: sembunyikan cursor terkait; bila kedua tangan hilang \>1 detik, pause gameplay. Resume setelah tracking stabil sekitar 1 detik dan konfirmasi jika diperlukan. Jangan menghukum anak.
-   Single player: kunci subjek pada setup dan jangan berpindah ke orang lain secara diam-diam; pause bila identitas/posisi subjek ambigu. Tidak perlu face recognition.

``` pseudo
onPose(frame):
  for hand in [left, right]:
    if not valid(hand, frame):
      invalidateCursor(hand); continue
    current = mapCalibrated(smooth(hand.position))
    if previousValid(hand) and gameState == PLAYING:
      if movementIsIntentional(hand) and cooldownReady(hand):
        target = nearestActiveIntersection(previous[hand], current)
        if target and atomicMarkPopped(target):
          emit PopEvent(target.type, target.position)
          startCooldown(hand)
    previous[hand] = current
```

State machine: HOME → SETUP → TUTORIAL → PLAYING ↔ PAUSED → CELEBRATION → HOME. Camera failure dari state aktif menuju PAUSED/SETUP. Gunakan monotonic time, pisahkan waktu sesi aktif dari waktu pause. Event pop memicu audio/partikel tanpa memblokir inference.

## 11. Adaptasi tingkat kesulitan

Mulai dengan target besar, lambat dan dekat posisi netral. Bila selama 10--15 detik tidak ada pop tetapi tracking valid, kurangi kecepatan, tambah diameter, kurangi jumlah target, dan tampilkan satu target dekat jangkauan tangan. Jika anak berhasil nyaman beberapa kali, boleh menambah satu target; tidak perlu mempercepat. Jangan menafsirkan jumlah pop sebagai penilaian perkembangan anak. Pengaturan manual orang tua mengalahkan adaptasi otomatis.

## 12. Audio dan voice over

Musik instrumental original/berlisensi: marimba, ukulele lembut, bell halus, tempo sekitar 80--100 BPM. Loop tanpa jeda kasar. SFX pop pendek dengan variasi pitch kecil; hindari ledakan, alarm, suara tajam. Duck musik saat voice over; jangan memutar pujian pada setiap pop. Sediakan volume musik, efek dan suara terpisah serta mute.

  Event             Dialog
  ----------------- -------------------------------------------
  Welcome           Halo! Aku Bubu. Ayo bermain gelembung!
  Tutorial          Gerakkan tanganmu ke gelembung. Pop!
  Berhasil          Wah, gelembungnya pecah!
  Idle              Mau coba yang ini?
  Tracking hilang   Kita istirahat sebentar, ya.
  Selesai           Terima kasih sudah bermain. Sampai jumpa!

## 13. Asset production (Blender / AI Agent)

  -----------------------------------------------------------------------------------------------------------------
  Asset                   Nama file                                    Kebutuhan
  ----------------------- -------------------------------------------- --------------------------------------------
  Bubu                    bubu.glb                                     Rig, 8 animasi, material tetap

  Pipi                    pipi.glb                                     idle, fly, appear

  Taman                   garden.glb                                   Modular low-poly, baked lighting opsional

  Gelembung               bubble.glb / bubble.png                      Shader sederhana, highlight, variasi warna

  Ikon                    star.svg, flower.svg, butterfly.svg          Siluet jelas

  Cursor                  cursor_left.png, cursor_right.png            Alpha, ukuran responsif

  Partikel                pop_particles.png                            Sprite atlas

  Audio                   pop_01.ogg, garden_loop.ogg, voice\_\*.ogg   Original/berlisensi
  -----------------------------------------------------------------------------------------------------------------

Target awal Bubu 5--12k triangles, Pipi 1--3k, environment 15--35k; bukan batas wajib, profilkan pada TV target. Texture atlas 512--1024, maksimal 2048 bila dibutuhkan. Gunakan material bersama, sedikit draw call, instancing/object pooling. Gelembung boleh berupa billboard sprite untuk mengurangi biaya transparansi 3D. Export glTF 2.0 GLB, apply transform, origin kaki untuk karakter, skala konsisten, animasi baked. Simpan .blend master dan reference sheet front/side/back, palet, ekspresi. Jangan membuat ulang Bubu dari prompt terpisah untuk tiap animasi; gunakan mesh dan rig master yang sama.

### Brief visual untuk AI Agent

Create a cozy stylized 3D preschool motion game in landscape 16:9. A pastel magical garden, rounded toy-like trees, soft daylight, simple readable background, large colorful floating soap bubbles with clear outlines and white curved highlights. A honey-brown baby bear named Bubu with cream muzzle and belly, sky-blue overalls and two yellow buttons stands at lower left. Keep the central play area uncluttered. Use the exact character proportions and palette defined in this GDD. No realistic fur, scary elements, flashing lights, competitive HUD, or dense UI. Produce reusable game assets, not a single flattened gameplay illustration.

## 14. Struktur proyek usulan

``` text
bubble-pop/
  assets/{characters,environment,bubbles,ui,audio}/
  core/{camera,pose,calibration,gesture}/
  game/{bubble-spawner,collision,rewards,session,difficulty}/
  screens/{home,setup,tutorial,play,pause,celebration,parents}/
  config/{gameplay,palette,audio}/
  tests/{tracking,collision,session,device}/
```

Sesuaikan dengan engine existing (Unity/Godot/native/web). Jangan migrasi engine hanya karena dokumen ini. Pisahkan interface PoseProvider, CameraProvider, BubbleSpawner, SessionController, AudioController dan SettingsStore. Gunakan konfigurasi untuk tuning, bukan magic numbers tersebar.

## 15. Android TV, performa dan privasi

-   Verifikasi dukungan USB UVC/camera API, permission, USB disconnect/reconnect, orientasi, dan lifecycle pada TV yang benar-benar digunakan. Android TV tidak selalu mengekspos webcam ke aplikasi.
-   Target render 30 FPS stabil minimum desain, 60 FPS jika mampu; inference 15--30 FPS sebagai target awal, ukur latensi kamera-ke-cursor dan usahakan \<150 ms jika perangkat mampu. Bukan jaminan perangkat.
-   Mulai inference resolusi rendah sesuai model; gunakan frame terbaru, jangan antre frame lama. Turunkan partikel, resolusi render, dan efek sebelum mengorbankan respons kontrol.
-   Seluruh pemrosesan kamera lokal; tidak menyimpan atau mengunggah frame, wajah, video, atau landmark mentah. Tanpa analytics pihak ketiga pada MVP. Lepaskan kamera ketika sesi berakhir atau aplikasi background. Tampilkan status kamera aktif.
-   Pengaturan orang tua: durasi, volume, sensitivitas, ukuran target, kalibrasi ulang, kamera, keluar. Lindungi dari perubahan tidak sengaja melalui remote/parent gate sederhana.
-   Orang tua mendampingi; area bebas benda, kabel dan furnitur tajam, TV stabil, anak tidak perlu mendekati layar. Jeda jika lelah atau frustrasi. Game bukan pengganti bermain fisik di luar layar.

## 16. Roadmap implementasi

1.  **Prototype:** reuse camera, dua cursor, satu target 2D, collision, suara pop. Uji mirror dan kalibrasi di TV.
2.  **MVP:** spawn, timer, pause/resume, tracking loss, tutorial, menu remote, pengaturan, normal/star bubbles, background sederhana.
3.  **Visual polish:** Bubu rigged, taman 3D, Pipi, partikel, voice over, optimasi.
4.  **Expansion:** mode warna, bunga, musik dan hewan setelah uji kenyamanan bersama orang tua.

## 17. Acceptance criteria dan QA

-   [ ] Game dapat dibuka, dijeda, dilanjutkan, dan ditutup hanya dengan remote.
-   [ ] Kamera yang didukung dapat diakses; izin ditolak/disconnect menghasilkan pesan dan jalur pemulihan.
-   [ ] Kedua tangan mengontrol cursor dengan arah mirror benar, termasuk resolusi dan aspect ratio berbeda.
-   [ ] Satu target yang disentuh kedua tangan hanya menghasilkan satu pop.
-   [ ] Gerakan cepat tetap terdeteksi melalui swept collision; frame hilang tidak menghasilkan pop palsu.
-   [ ] Semua target berada di area nyaman hasil kalibrasi; anak tidak perlu melompat atau mendekati TV.
-   [ ] Timer berhenti saat pause dan tracking hilang; tidak ada hukuman untuk target terlewat.
-   [ ] Sesi berakhir tanpa autoplay, dapat dihentikan kapan saja.
-   [ ] Audio tidak menumpuk berlebihan; tidak ada kilatan cepat.
-   [ ] Kamera dilepas saat keluar; tidak ada upload atau penyimpanan frame.
-   [ ] Uji performa minimal satu sesi penuh dan beberapa sesi berulang pada TV target; catat FPS, latensi, suhu/thermal throttling dan crash.
-   [ ] Uji bersama anak dengan pendamping: apakah memahami aksi, nyaman meraih, dan menikmati permainan; hentikan jika tidak nyaman. Sesuaikan berdasarkan observasi, bukan skor.

## 18. Instruksi akhir untuk AI Agent

Baca seluruh GDD. Inspeksi proyek Bunny Run terlebih dahulu untuk mengetahui engine, camera pipeline, model pose, resolusi, dan deployment. Jangan mengubah fitur existing tanpa kebutuhan. Implementasikan prototype paling kecil, uji pada perangkat target, lalu lanjutkan MVP. Laporkan asumsi, file yang diubah, keterbatasan perangkat, hasil pengujian nyata, dan pekerjaan tersisa. Jangan mengklaim fitur berjalan sebelum diuji. Prioritaskan respons gerakan dan kenyamanan anak di atas kualitas grafis.
