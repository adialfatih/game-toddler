# Taman Bermain: game gerak untuk balita

Game yang dimainkan dengan **gerakan badan** di depan kamera dan ditampilkan di **TV**. Anak melompat, bergeser, jongkok, atau menyentuh gelembung dengan tangan, lalu game di layar ikut bergerak.

![Kelinci Lari](kelinci-lompat/sampul.jpg)

## Yang dibutuhkan

- Laptop atau PC dengan **Google Chrome**
- **Webcam** (USB atau kamera bawaan laptop)
- **Kabel HDMI** ke TV
- **Internet** saat pertama kali main, untuk mengunduh AI pendeteksi gerak

## Menjalankan di TV

1. Sambungkan laptop ke TV pakai kabel HDMI, lalu pilih input HDMI di TV.
2. Download repo ini, lalu buka terminal di folder repo.
3. Jalankan:

   **Linux**
   ```
   ./main-di-tv.sh
   ```
   Chrome terbuka layar penuh dan suara langsung bisa bunyi.

   **Windows**

   Klik dua kali `main-di-tv.bat`. Chrome terbuka layar penuh dan suara langsung bisa bunyi. Server berjalan di jendela kecil "Server Taman Bermain"; tutup jendela itu kalau sudah selesai main.

   **Mac**
   ```
   python serve.py
   ```
   Lalu buka `http://localhost:8985` di Chrome dan tekan **F11** untuk layar penuh. Klik layar sekali supaya suaranya bisa bunyi.

4. Saat Chrome minta izin kamera, klik **Izinkan**.

Game harus dibuka lewat server seperti di atas. Kalau file `index.html` dibuka langsung, kamera dan suaranya tidak jalan.

## Menaruh kamera

- Taruh kamera di bawah atau di atas TV, setinggi pinggang, menghadap anak.
- Anak berdiri **2–3 meter** dari kamera. Seluruh badan dari kepala sampai lutut harus kelihatan.
- Ruangan terang. Sisakan ruang kosong selangkah ke kiri dan ke kanan anak.

## Memilih menu pakai tangan

Anak bisa memilih game dan karakter tanpa remote:

1. Di halaman utama, nyalakan tombol **✋ Pilih pakai tangan** sekali. Setelannya diingat.
2. Anak **mengangkat tangan**. Muncul tangan besar di layar yang ikut bergerak.
3. Arahkan tangan ke pilihan lalu **tahan sekitar 1,5 detik** sampai lingkaran hijau penuh.

Kalau kursornya tidak muncul, tekan **I** untuk melihat angka deteksi.

## Main pakai remote / keyboard

| Tombol | Fungsi |
|---|---|
| ← → | geser kiri / kanan |
| ↑ / OK / Spasi | lompat |
| ↓ (tahan) | jongkok |
| Back / Esc / P | jeda |
| I | info deteksi kamera |

Tabel di atas untuk Kelinci Lari. Di menu Kelinci Lari ada pilihan **Main pakai tombol** untuk main tanpa kamera.

## Jeda tanpa mouse

Kedua game punya tombol **⏸ Jeda** di pojok kanan atas. Popup jeda berisi **Lanjut main** dan **Halaman utama** (Kelinci Lari juga **Ganti karakter**).

- **Anak keluar dari kamera lebih dari 5 detik** → popup jeda muncul sendiri.
- Pilihan di popup bisa dipilih dengan **kursor tangan**: angkat tangan, arahkan ke pilihan, tahan sekitar 1,5 detik.
- Pakai remote: Back / Esc untuk jeda, panah + OK untuk memilih, Back lagi untuk lanjut main.

Di **Taman Gelembung**, anak cukup menggerakkan tangan. Untuk jeda di Gelembung, remote memakai OK / Back. Di Pengaturan ada **Coba pakai mouse** untuk mencoba tanpa kamera.

## Game

- **Taman Gelembung**: sentuh gelembung dengan tangan kiri atau kanan. Ada Bubu si beruang dan Pipi si kupu-kupu. Tanpa kalah, cocok untuk anak 3 tahun.
- **Kelinci Lari Versi 2**: lari ke depan di 3 jalur. Lompati kayu, geser menghindari batu, jongkok di bawah bendera. Ada bintang pelangi untuk mode SUPER.
- **Kelinci Lari Versi 1**: lari di tempat supaya karakter berlari, lompat untuk melewati rintangan.

Tingkat **Balita** paling mudah dan banyak bantuannya. Menabrak tidak membuat kalah.
