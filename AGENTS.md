# Panduan Project — partisiruangrapat.web.id

Website spesialis niche **Partisi Ruang Rapat** (Peredam Suara, Partisi Geser Movable Wall, dan Pintu Lipat Akustik) di bawah naungan **CV Pireki Asia (PIREKI)**.

## Komunikasi & Bahasa
- **WAJIB**: Selalu berkomunikasi dan menulis respons dalam **Bahasa Indonesia**. Ringkas, padat, profesional.

## Standar Penulisan & Konten
- **Sumber Pengetahuan Tunggal**: `SUMBER-PENGETAHUAN.md` di root project. Semua spesifikasi teknis (Rockwool 80 kg/m³, 60 dB, mekanisme jack, garansi, portofolio) merujuk ke file ini.
- **Peta Jalan Konten**: `rencana-konten.md` di root project sebagai daftar antrean judul artikel Teknis dan Blog.
- **Skill Wajib Penulisan Artikel**: Gunakan skill **`penulis-ahli`** untuk membuat atau mengedit konten blog/edukasi/produk (Humanizer + SEO/GEO 2026 + Non-Commodity Content).
- **Riset & Arsitektur Keyword**: Gunakan skill **`pakar-entity-seo`** sebelum artikel diproduksi.

## Alur Kerja Otomatis: "Buat Konten Apa Kita Hari Ini"
Jika pengguna mengirim instruksi seperti **"buat konten apa kita hari ini"** (atau pertanyaan serupa tentang konten yang harus dibuat hari ini), AI Agent WAJIB mengikuti alur kerja berikut:

0. **Pembacaan Dokumen Wajib (Tanpa Perlu Diminta)**:
   - Sebelum menjawab atau mengusulkan apa pun, AI Agent **WAJIB membaca ulang** file `AGENTS.md` ini dan file `rencana-konten.md` secara utuh pada setiap sesi/permintaan baru.
   - Aturan ini bersifat mutlak: **dilarang** menjawab pertanyaan konten hari ini hanya berdasarkan ingatan, asumsi, atau konteks percakapan sebelumnya. Jika kedua file belum dibaca pada giliran tersebut, AI Agent belum boleh menjawab.
   - Jika salah satu file tidak ditemukan atau tidak dapat dibaca, laporkan kepada pengguna dan jangan mengarang daftar judul.

1. **Pemeriksaan Status Konten**:
   - Buka dan baca file `rencana-konten.md`.
   - Periksa file yang sudah ada di `src/content/artikel/` untuk melihat judul mana saja yang sudah terbit dan mana yang belum dibuat.
   - Prioritaskan judul dari daftar **Prioritas Batch 1** (baik rubrik Teknis maupun Blog).

2. **Rekomendasi Judul**:
   - Tampilkan 2–3 opsi judul yang belum dibuat secara ringkas dan terstruktur kepada pengguna, beserta alasan singkat mengapa judul tersebut penting diproduksi.
   - Minta pengguna memilih atau menyetujui salah satu judul.

3. **Eksekusi Bertahap Pasca-Persetujuan Pengguna**:
   - **Tahap 1 (Riset Semantik):** Jalankan skill **`pakar-entity-seo`** untuk meriset keyword semantik, pemetaan entitas Schema.org, knowledge graph, dan outline E-E-A-T mendalam berdasarkan H1 judul yang dipilih.
   - **Tahap 2 (Eksekusi Penulisan):** Lanjutkan penulisan ke skill **`penulis-ahli`** untuk menuliskan artikel final ke dalam `src/content/artikel/[slug].md` (kaidah humanizer, tanpa em-dash, SEO/GEO 2026, non-komoditas). **WAJIB:** Penulis wajib memeriksa `SUMBER-PENGETAHUAN.md` Bab 8 dan menyisipkan frasa kata kunci target (Homepage `/`, tipe produk, sektor penerapan, pilar teknis, dan kota yang relevan) secara natural dalam paragraf tanpa link manual, agar auto-linker memprosesnya otomatis saat build.
   - **Tahap 3 (Update Status):** Perbarui status artikel tersebut di `rencana-konten.md` menjadi sudah terbit.

## Placeholder Prompt Gambar (Google Flow)
Situs ini adalah web pendukung `pireki.id` dan memakai karakter Google Flow yang sama.

- Karakter: wajib tulis `##nilamsariwati##` di prompt (di Google Flow ganti dengan `@nilamsariwati`).
- Latar atau interaksi partisi: tulis `##partisiruangan##` (di Google Flow ganti dengan gambar referensi partisi ruangan). Hanya pakai bila adegan berlatar partisi atau karakter berinteraksi dengan partisi; jangan dipaksakan bila adegan tidak menampilkan partisi.
- Jangan mendeskripsikan identitas karakter (wajah, pakaian, postur) dan jangan merinci suasana partisi, karena aset Flow sudah menentukannya.
- Catat prompt lewat `python3 _workflow/gambar.py prompt --id 11 ...`.

## Tech Stack & Performa
- **Framework**: Astro 7 (Static Site Generation / SSG).
- **Hosting**: Shared Hosting Domainesia (cPanel / Apache). Output folder `dist/` siap deploy.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`.
- **Navigasi & Transisi**: `ClientRouter` (Astro View Transitions) + Prefetch `prefetchAll: true`.
- **URL Standar**: `trailingSlash: 'always'`.
- **Desain**: Industrial deluxe, mobile-first responsive, micro-animations, fast LCP, zero layout shifts.

## Perintah Pengembangan
- `npm run dev` atau `astro dev --background`
- `npm run build` (menghasilkan folder `dist/`)
- `npm run preview`


---

## Deployment Target

- **Platform:** DomaiNesia (cPanel Addon Domain)
- **Target Path:** `/home/apitowpc/partisiruangrapat.web.id/`
- **Catatan & Metode:** Gunakan skill `cpanel-domainesia`. Perintah cepat: `npm run deploy`

---

## Standar Wajib Artikel dan Draft (rujukan AGENTS.md induk)

Berlaku untuk semua artikel dan draft di project ini. Rujukan lengkap:
`AGENTS.md` induk bagian `Standar Wajib Artikel dan Draft`.

- Draft baru wajib `draft: true`; jangan ubah manual, terbitkan lewat
  `python3 _workflow/terbit.py terbit --site partisiruangrapat.web.id`.
- Judul SEO 50-60 karakter, description/meta 110-160 karakter, tanpa em dash,
  en dash, emoji, atau pola AI. Semua fakta dari `SUMBER-PENGETAHUAN.md`.
- Gambar lokal `.webp` dengan nama file = slug artikel; `imgPrompt` bahasa
  Inggris satu paragraf sesuai placeholder `##nilamsariwati##` (dan
  `##partisiruangan##` hanya bila adegan memang berlatar partisi).
- Artikel pilar (>=600 kata, intent komersial) wajib punya minimal satu tabel
  komparasi markdown (3-4 kolom, baris `|---|`) dan blok FAQ minimal 3
  pertanyaan (disarankan 4-6) sejak tahap draft, bukan menunggu terbit.
- FAQ project ini: FAQ teks badan koleksi `artikel` (schema `artikel` tidak
  punya field `faq`), dengan heading `## Pertanyaan yang Sering Diajukan
  Seputar <topik>` lalu tiap pertanyaan `### <pertanyaan>` dan paragraf
  jawaban. `FAQPage` JSON-LD DILARANG ditambahkan.
- Audit wajib sebelum draft dianggap selesai (dari folder induk):
  `python3 _workflow/audit_pilar.py --draft --site partisiruangrapat.web.id --rinci`,
  `python3 _workflow/audit_teknis.py --site partisiruangrapat.web.id --rinci`,
  `python3 _workflow/cek_tautan.py --site partisiruangrapat.web.id`,
  `python3 _workflow/status.py --stok`. Wajib 0 kurang tabel/FAQ, 0 judul
  kembar, 0 judul/description di luar rentang, 0 tautan internal rusak.
  Gambar yang belum ada dicatat menunggu Fase B.
- Wajib lolos enam butir Gerbang Kepatuhan Spam Google di `AGENTS.md` induk.
