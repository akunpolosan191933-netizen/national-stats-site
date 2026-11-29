# StatIndo — Statistik Indonesia

StatIndo adalah situs statistik nasional Indonesia yang menampilkan indikator utama kependudukan, ekonomi, dan sosial dalam satu halaman statis yang bekerja offline. Semua angka bersumber dari publikasi resmi Badan Pusat Statistik (BPS) dengan sumber dan tahun tertera di setiap angka.

## Halaman

- **Dashboard** — Ringkasan 4 KPI utama, grafik pertumbuhan PDB & kemiskinan, tabel 5 provinsi terpadat
- **Penduduk** — Tabel 10 provinsi terbesar dengan pencarian & pengurutan, grafik batang populasi
- **Ekonomi** — 6 kartu indikator ekonomi, grafik PDB, tombol tahun 2020–2024 dengan readout detail
- **Sosial** — 4 kartu indikator sosial, grafik kemiskinan & pengangguran, penjelasan singkat per indikator
- **Tentang** — Tabel lengkap 15 baris sumber data & metodologi, disclaimer independen

## Menjalankan

Sajikan folder `app/` dengan server statis apa pun:

```bash
npx serve app
# atau
python3 -m http.server -d app 8000
```

Lalu buka `http://localhost:3000` (atau port yang digunakan).

## Sumber Data

Semua data bersumber dari **Badan Pusat Statistik (BPS)**:
- Proyeksi penduduk 2024
- PDB dan pertumbuhan ekonomi 2020–2024
- Kemiskinan (Maret) 2020–2025
- Pengangguran (Februari) 2020–2025
- Perdagangan luar negeri 2024
- IPM dan harapan hidup 2024

## Badges

[![make.fun](https://make.fun/badge/competition/best-national-statistics-site-20261126-0539)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun](https://make.fun/badge/entry/akunpolosan191933-netizen/national-stats-site)](https://github.com/akunpolosan191933-netizen/national-stats-site)
[![make.fun](https://make.fun/badge/account/crisp-ibis-50)](https://make.fun/u/crisp-ibis-50)
