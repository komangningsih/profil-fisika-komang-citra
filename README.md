# Fisika by Komang Citra

Web profil guru Fisika sekaligus portal pembelajaran interaktif untuk siswa SMA. Dibangun sebagai **frontend-only** berdasarkan `product_requirement_document.md`.

## Fitur

- **Profil guru** — perkenalan, filosofi mengajar, pengalaman, dan area fokus.
- **Materi Hukum Newton** — Hukum I, II, dan III Newton dengan Markdown, LaTeX/KaTeX, contoh soal, dan pembahasan.
- **Lab virtual** — simulasi canvas Hukum II Newton dengan slider massa, gaya dorong, dan koefisien gesek; vektor gaya, grafik v–t, kontrol Play/Pause/Reset, serta preset percobaan.
- **Kuis interaktif** — pilihan ganda, isian singkat, dan uraian; penilaian otomatis, pembahasan, dan penyimpanan respons.
- **Studio konten** — pembuat materi dan kuis bergaya Google Forms dengan pratinjau sebelum publikasi.
- **Tema** — mode terang/gelap dan tiga latar (Cosmic Space, Minimalist Lab, Gradient Physics Blue/Aurora), tersimpan di `localStorage`.
- **Responsif** — layout diuji dari 320 px hingga desktop.

## Teknologi

- React 19 + Vite 8
- Tailwind CSS v4
- React Router (`HashRouter`) untuk hosting statis
- KaTeX melalui `react-markdown` + `remark-math` + `rehype-katex`
- Lucide React untuk ikon
- Canvas API untuk simulasi fisika

## Menjalankan

Prasyarat: Node.js 22+ (disarankan) dan npm.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173/`.

Perintah lain:

```bash
npm run build     # build produksi ke folder dist/
npm run preview   # pratinjau hasil build
```

## Kustomisasi

### Profil guru

Semua data profil berada di `src/config.js` — nama, peran, tagline, sosial media, statistik, pengalaman, dan area fokus.

### Foto profil

Foto profil saat ini berada di `public/profil.jpg` dan dipakai melalui `src/config.js`:

```js
photo: './profil.jpg',
```

Untuk mengganti foto, timpa `public/profil.jpg` atau letakkan file baru di `public/` lalu sesuaikan nilai `photo`. Jika `photo` dikosongkan, situs menampilkan monogram placeholder.

### Materi dan kuis awal

Konten contoh berada di `src/data/seed.js`. Konten yang dibuat atau diubah lewat Studio disimpan di browser.

## Penyimpanan data (frontend-only)

| Kunci `localStorage` | Isi |
| --- | --- |
| `kcn.theme.v1` | Mode tema dan latar pilihan |
| `kcn.content.v1` | Materi, kuis, dan respons siswa |

Tidak ada server, autentikasi, atau database pada tahap ini. Data hanya tersimpan pada perangkat/browser yang sama. Gunakan tombol **Reset data contoh** di halaman Studio untuk mengembalikan konten ke data awal.

## Rute

| Rute | Halaman |
| --- | --- |
| `/` | Beranda |
| `/profil` | Profil guru |
| `/materi` | Daftar materi |
| `/materi/:slug` | Detail materi |
| `/simulasi` | Lab virtual |
| `/kuis` | Daftar kuis |
| `/kuis/:id` | Pengerjaan kuis |
| `/studio` | Studio konten guru |

## Deployment

`vite.config.js` memakai `base: './'`, dan aplikasi memakai `HashRouter`, sehingga hasil build di `dist/` dapat diunggah ke hosting statis apa pun (GitHub Pages, Netlify, Vercel, cPanel) tanpa konfigurasi rewrite.

## Catatan

- Studio konten adalah demo lokal tanpa login; autentikasi guru dan database MySQL direncanakan pada tahap backend.
- Animasi dan efek latar otomatis dikurangi saat pengguna mengaktifkan `prefers-reduced-motion`.
