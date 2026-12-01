# Taman Gelembung — Catatan

Game kedua di Taman Bermain. Dasarnya konsep `../konsep_game_pecahkan_gelembung.md`.

## Status (1 Des 2026)

- Versi pertama, 2D. Dites otomatis di komputer dengan mouse dan dengan tangan palsu. **Belum diuji dengan anak di depan kamera.**
- Grafis 3D (Blender) ditunda ke pengembangan berikutnya.

## Isi

- **Bubu**, beruang madu dengan overall biru, di kiri bawah. Gerakannya: bernapas, berkedip, melambai, meniup gelembung, menunjuk, tepuk tangan, tertawa, dan dadah.
- **Pipi**, kupu-kupu lavender. Muncul dari gelembung kupu-kupu, dan ikut di layar akhir.
- Gelembung:

  | Jenis | Peluang | Efek |
  |---|---|---|
  | biasa (5 warna) | 75% | pop + percikan |
  | bintang | 15% | bintang terbang ke pojok kiri atas |
  | bunga | 7% | bunga mekar, lalu tertanam di rumput |
  | kupu-kupu | 3% | Pipi muncul dan terbang |
- Tidak ada kalah, nyawa, atau skor. Gelembung yang tidak disentuh hilang pelan-pelan.

## Alur

1. **Menu**: Mulai, Pengaturan, Halaman utama.
2. **Setup kamera**: anak berdiri di depan kamera. Lanjut otomatis setelah bahu dan tangan terlihat; OK untuk melewati.
3. **Tutorial**: satu gelembung besar, tanpa batas waktu.
4. **Main**: 2,5 menit (bisa diubah).
5. **Perayaan**: bunga mekar, Bubu dadah. Tidak ada main otomatis berikutnya; orang tua memilih Main lagi atau Selesai.

## Kontrol

- Anak cukup menggerakkan **tangan kiri dan kanan**. Ada dua kursor cap kaki beruang: kiri merah muda, kanan biru.
- Gerakan cepat tetap kena, karena jalur gerak tangan di antara dua frame ikut dihitung.
- Satu gelembung hanya pecah sekali, walau disentuh dua tangan.
- Tangan yang diam tidak memecahkan gelembung yang baru muncul di atasnya.
- **Tombol ⏸ Jeda** di pojok kanan atas (klik pakai mouse), atau **remote**: OK = jeda, Back = kembali, I = info deteksi + kamera kecil.
- Popup jeda: **Lanjut main**, **Halaman utama** (kembali ke Taman Bermain), atau **Selesai & lihat hasil** (ke layar perayaan). Saat main pakai kamera, pilihan di popup bisa dipilih dengan **kursor tangan** (angkat tangan, tahan 1,5 detik), walau setelan "Pilih pakai tangan" mati.
- Tombol jeda tidak bisa dipilih dengan kursor tangan, jadi anak tidak menjeda tanpa sengaja.
- Anak tidak terlihat lebih dari 1 detik → otomatis "Kita istirahat sebentar, ya". Lanjut sendiri setelah anak terlihat lagi selama 1 detik. Kalau anak tidak terlihat lebih dari **5 detik** (`C.awayMenu`), popup jeda muncul sendiri.

## Bantuan otomatis

- Sekitar 12 detik tidak ada gelembung pecah, padahal tangan terlihat:
  - gelembung jadi lebih besar dan lebih lambat, dan jumlahnya dikurangi
  - satu gelembung muncul dekat tangan, dan Bubu bertanya "Mau coba yang ini?"
- Kalau anak lancar, boleh tambah satu gelembung (maksimal 5). Kecepatannya tidak dinaikkan.

## Pengaturan orang tua

Pengaturan hanya bisa dibuka dengan remote, tidak dengan tangan. Isinya:

- lama main
- ukuran gelembung
- jangkauan tangan ("Dekat" = cukup gerak sedikit)
- volume musik, efek, dan suara Bubu
- pilihan kamera
- **Coba pakai mouse**: main tanpa kamera, penunjuk mouse jadi tangan

## Angka yang bisa disetel

Ada di objek `C` di bagian atas `index.html`:

- ukuran, kecepatan, dan umur gelembung
- jeda munculnya gelembung
- toleransi sentuh
- jumlah gelembung
- waktu bantuan
- kehalusan kursor

Area gerak tangan dihitung dari lebar bahu dan panjang badan anak (`updateHands`).

## Suara

- Suara Bubu dibuat dengan VoxCPM2, memakai suara dasar anak beruang (`alat-suara/bubu-dasar.wav`). Daftar kalimatnya ada di `alat-suara/bubu.json`; cara membuat ulang sama seperti di `../kelinci-lompat/CATATAN.md`.
- Musik marimba (90 BPM) dan bunyi pop dibuat langsung oleh browser, tanpa file.
