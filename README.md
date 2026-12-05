# Romantic Garden Wedding Invitation — Joshua & Vania

Prototype website statis untuk undangan pernikahan.

## Cara preview
1. Ekstrak ZIP.
2. Buka `index.html` di browser modern (Chrome, Safari, Edge).
3. Uji tombol Buka Undangan, countdown, navigasi, RSVP, dan link Google Maps.

## Data saat ini
- Mempelai: Joshua & Vania
- Tanggal: 27 November 2027
- Venue: Malaka
- Kota: Bandung
- Bahasa: Indonesia

## Sebelum dipublikasikan
Lengkapi dan periksa:
- Jam akad dan resepsi.
- Alamat lengkap serta tautan Google Maps yang tepat untuk venue Malaka.
- Foto asli prewedding.
- Nama orang tua (jika ingin ditampilkan).
- Detail rekening / e-wallet (jika digunakan).
- Nomor WhatsApp penerima RSVP atau integrasi Google Sheets/database.

## Catatan fungsionalitas
- Countdown berjalan otomatis menuju 27 November 2027 pukul 09.00 WIB sebagai nilai sementara.
- RSVP demo dan ucapan tersimpan di `localStorage` browser tamu, bukan terkirim ke pemilik undangan.
- Foto ilustrasi diambil dari URL Unsplash dan memerlukan koneksi internet.
- Link peta saat ini mencari "Malaka Bandung"; pastikan pin/alamat venue benar sebelum dibagikan.

## Publikasi
### GitHub Pages
1. Buat repository GitHub baru.
2. Upload `index.html`.
3. Buka Settings → Pages.
4. Pilih deploy dari branch `main`, folder `/root`, lalu Save.
5. Tunggu proses publikasi dan gunakan URL yang diberikan GitHub.

### Netlify
1. Buka Netlify dan login.
2. Pilih Add new site → Deploy manually.
3. Seret folder hasil ekstrak ke area deploy.
4. Gunakan URL Netlify yang muncul; domain dapat diatur kemudian.

Untuk RSVP lintas perangkat, sambungkan form ke Google Sheets (misalnya Apps Script) atau layanan database/form endpoint sebelum publikasi.
