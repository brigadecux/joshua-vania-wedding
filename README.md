# Romantic Garden Wedding Invitation — Joshua & Vania

Website undangan statis untuk GitHub Pages.

## Data acara
- Joshua & Vania
- 27 November 2027
- Malaka, Bandung

## RSVP Google Sheets
Form RSVP diarahkan ke Google Apps Script Web App yang telah diberikan pemilik.

Payload yang dikirim:
- `nama`
- `kehadiran` (`Hadir` atau `Tidak Hadir`)
- `jumlah` (0 jika tidak hadir)
- `ucapan`

Catatan teknis: browser mengirim request `no-cors` agar tidak memicu preflight lintas-origin. Browser tidak dapat membaca balasan server, sehingga pesan di halaman berarti permintaan telah dikirim oleh browser, bukan verifikasi bahwa baris sudah masuk. Selalu lakukan satu pengujian dan periksa tab `RSVP` di Google Sheets.

## Update di GitHub Pages
1. Extract ZIP ini.
2. Buka repository GitHub `joshua-vania-wedding`.
3. Upload/replace `index.html` dan `README.md` di root repository.
4. Commit changes ke branch `main`.
5. Tunggu GitHub Pages selesai deploy, lalu refresh website.

## Sebelum undangan dibagikan
- Lengkapi waktu akad dan resepsi.
- Pastikan alamat Malaka dan pin Google Maps benar.
- Ganti foto ilustrasi dengan foto milik pasangan.
- Lengkapi informasi wedding gift jika akan digunakan.
- Uji RSVP dan pastikan respons muncul di Google Sheets.


## RSVP dengan ID Undangan

Website versi ini membaca parameter `id` dan `to` dari URL personal. Contoh:

- `https://brigadecux.github.io/joshua-vania-wedding/?id=INV001&to=Keluarga%20Joshua`
- `https://brigadecux.github.io/joshua-vania-wedding/?id=INV002&to=Keluarga%20Vania`

Form RSVP mengirim `idUndangan` ke Google Apps Script. Pastikan fungsi `doPost(e)` pada Apps Script sudah diperbarui untuk memvalidasi ID pada tab `Guest List` dan menyimpan ID tersebut di kolom G tab `RSVP`. Link personal sebaiknya dibagikan hanya kepada penerima undangan; ID INV001, INV002, dan seterusnya adalah pengenal, bukan kata sandi.
