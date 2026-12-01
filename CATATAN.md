# Taman Bermain — Catatan

Halaman utama semua game buatan sendiri. Setiap game punya folder sendiri di sini.

| File | Isi |
|---|---|
| `index.html` | Halaman utama: kartu semua game |
| `tangan.js` | Kursor tangan: memilih menu pakai kamera |
| `main-di-tv.sh` | Buka layar penuh di TV, suara langsung bunyi |
| `serve.py` | Server lokal; browser selalu mengambil versi terbaru |
| `kelinci-lompat/` | Game Kelinci Lari (catatannya di `kelinci-lompat/CATATAN.md`) |
| `gelembung/` | Game Taman Gelembung (catatannya di `gelembung/CATATAN.md`) |

## Cara menjalankan

Cara paling gampang, jalankan:

```
cd /data/adish/testing
./main-di-tv.sh
```

Server menyala sendiri dan Chrome terbuka layar penuh, dengan profil Chrome terpisah. Izin kamera ditanya sekali. Tekan F11 atau Alt+F4 untuk keluar.

Cara biasa: `python3 serve.py` dari folder ini, lalu buka `localhost:8985`. Dengan cara ini, suara baru bunyi setelah layar diklik atau tombol remote ditekan sekali.

## Memilih pakai tangan

- Nyalakan sekali lewat tombol **"✋ Pilih pakai tangan"** di halaman utama. Setelannya diingat browser.
- Anak berdiri di depan kamera lalu **mengangkat tangan**. Tangan besar di layar ikut bergerak.
- **Tahan tangan di atas pilihan sekitar 1,5 detik.** Lingkaran hijau pelan-pelan penuh, lalu "ting!" dan pilihan terbuka.
- Bisa pakai tangan kanan atau kiri. Cukup digerakkan di depan dada, tidak perlu merentang jauh.
- Di pojok kanan bawah ada kamera kecil. Titik kuning menandai tangan yang terbaca; bingkainya hijau kalau tangan terbaca.
- Yang bisa dipilih pakai tangan:
  - halaman utama
  - halaman Kelinci Lari (Versi 1, Versi 2, Halaman utama)
  - menu Versi 1 dan Versi 2 (karakter, Mulai Main, Halaman utama)
  - layar akhir (Main lagi, Ganti karakter, Halaman utama)
- Yang tetap pakai remote atau keyboard: nama, tingkat, lama main, suara.
- Angka yang bisa disetel ada di bagian atas `tangan.js`:
  - `DWELL`: lama menahan tangan
  - `SMOOTH`: kehalusan gerak kursor
  - `MAG`: seberapa mudah pilihan "kena"

## Menambah game baru

1. Buat folder baru di sini, dengan `index.html` di dalamnya.
2. Tambahkan satu baris di daftar `GAMES` dalam `index.html` (halaman utama).
3. Taruh gambar sampul 16:9 `sampul.jpg` di folder game.
4. Untuk pilih pakai tangan, beri atribut `data-tangan` pada tombol, lalu tambahkan:

   ```html
   <script type="module">
   import { createHand, handOn } from '../tangan.js';
   if (handOn()) createHand({ standalone: true });
   </script>
   ```
