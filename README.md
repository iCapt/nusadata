# NusaData — Lompatan R3/R4

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/iCapt/nusadata/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/iCapt/nusadata/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Atlas 38 provinsi + cerita "Dua Indonesia" yang dihitung dari data.
Target: lompatan dari rank 190 (R2, skor 628.919) ke rentang 50–90 di R3,
atau final bila R3 tidak terkejar.

## Isi

- `app/index.html` — Dua Indonesia: empat kesenjangan yang dihitung, tren
  kemiskinan nasional, kemiskinan per pulau.
- `app/atlas.html` — Atlas 38 provinsi: cari, urutkan, saring pulau, klik
  baris untuk panel detail (peringkat, pangsa penduduk, pangsa miskin).
- `app/bandingkan.html` — Bandingkan dua provinsi atau provinsi vs nasional.
- `app/ekonomi.html` — Lima tahun dalam angka 2019–2024.
- `app/sumber.html` — Sumber + panel kejujuran (yang belum kami ketahui).
- `app/js/data.js` — semua data: 38 provinsi dari BPS BRS No. 50/07/Th.
  XXVII, 1 Juli 2024 (Tabel 7/8/9) + proyeksi penduduk BPS + deret nasional
  2019–2024 dari BPS, Bank Dunia WDI, Kemenkeu, BI.
- `app/js/app.js`, `app/js/charts.js` — logika + grafik SVG tangan.
- `main.ts` — entry program (menyalin app/ + screenshots/, menulis dossier).
- `serve.ts` — dev server statis. `shots.json` — daftar 4 screenshot.

## Verifikasi (sebelum submit)

1. Node smoke test: jumlah 38 populasi = 281.603,8 ribu; jumlah 38
   jumlah-miskin = 25.219,20 ribu; rata-rata tertimbang vs 9,03%;
   rasio cerita dihitung ulang (93x, 8,2x, 3,6x, 55,7%, 52,5%).
2. Playwright interact test: tiap halaman tanpa console error; atlas
   cari/urut/filter berfungsi; bandingkan memilih 2 provinsi dan
   menampilkan selisih; semua angka tampil cocok dengan data.js.
3. 4 screenshot, masing-masing <=256 KiB, cocok byte-for-byte dengan kode.
4. Determinisme: build 2x, output byte-identical.

## Catatan data

- Deret kemiskinan nasional memakai Maret konsisten (2019 9,41; 2020 9,78;
  2021 10,14; 2022 9,54; 2023 9,36; 2024 9,03). R2 memakai angka provinsi
  vintage campuran (mis. Aceh 14,45 = Maret 2023); di sini semua Maret 2024.
- APBN memakai realisasi Kemenkeu dari data R2 yang sudah terverifikasi
  (pendapatan 2019 Rp1.960,6 T; defisit 2022 2,38% PDB; defisit 2023 1,65%).
- 6 DOB Papua tidak punya angka Maret 2023 (null, dijelaskan di panel
  kejujuran). Perubahan kemiskinan: 29 dari 32 provinsi turun, 3 naik,
  penurunan terbesar NTB -0,94 poin (dihitung, bukan diklaim).

<sub>Entered on [make.fun](https://make.fun/?ref=icapt-2&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
