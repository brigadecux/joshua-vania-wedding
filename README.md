# Joshua & Vania — Romantic Garden Wedding Invitation

## RSVP dengan satu link bersama
- Semua tamu menggunakan satu link undangan publik.
- Tidak menggunakan ID personal dan tidak membutuhkan Guest List.
- Nama tamu diisi langsung pada formulir.
- Satu nama hanya dapat mengirim satu konfirmasi, dengan validasi di server.
- Website menampilkan nama, status kehadiran, jumlah tamu, serta ucapan & doa.

Website: https://brigadecux.github.io/joshua-vania-wedding/

## Google Sheets
Spreadsheet ID: 1M27Hf8DiFkRNt3qlBAprhnHBVEyGQb7daH-qMn8O3wI
Tab yang digunakan: RSVP
Kolom A-F: Timestamp | Nama Tamu | Kehadiran | Jumlah Tamu | Ucapan | Sumber

Kolom G lama (ID Undangan) tidak lagi digunakan. Tab Guest List tidak lagi digunakan oleh sistem baru; biarkan sebagai arsip atau hapus setelah backup jika sudah yakin tidak dibutuhkan.

## Update Apps Script
1. Buka project Apps Script yang terhubung ke spreadsheet.
2. Ganti seluruh isi Code.gs dengan isi `AppsScript_Shared_RSVP.txt`.
3. Save.
4. Deploy > Manage deployments > Edit deployment aktif.
5. Pilih New version lalu Deploy. URL /exec tetap sama.
6. Web App harus berjalan sebagai pemilik script dan dapat diakses publik agar tamu bisa mengirim RSVP.

## Update GitHub Pages
1. Upload `index.html` baru ke repository `brigadecux/joshua-vania-wedding`.
2. Commit ke branch main.
3. Tunggu GitHub Pages selesai publish.

## Catatan penting
- Pencegahan duplikat berdasarkan nama setelah normalisasi huruf besar/kecil dan spasi. Dua orang berbeda dengan nama identik dapat dianggap orang yang sama.
- Daftar konfirmasi ditampilkan secara publik. Hindari menulis informasi pribadi di kolom ucapan.
- Hapus baris uji coba seperti `Test RSVP` dari tab RSVP sebelum membagikan link.
- Data lama yang tersimpan di RSVP tetap dipertahankan dan dapat ikut tampil. Periksa data uji coba sebelum publikasi.
- Simpan backup spreadsheet sebelum menghapus tab Guest List atau mengubah struktur.
