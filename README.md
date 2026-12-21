# Fisika by Komang Citra

Web profil mahasiswa Pendidikan Fisika sekaligus portal pembelajaran interaktif untuk siswa SMA. Dibangun dengan React + Vite dan terhubung ke **Supabase (PostgreSQL)** untuk penyimpanan konten, respons kuis, dan autentikasi admin. Tanpa Supabase, aplikasi tetap berjalan sebagai demo lokal berbasis `localStorage`.

## Fitur

- **Profil** — perkenalan, filosofi belajar, perjalanan kuliah, dan area fokus.
- **Materi Hukum Newton** — Hukum I, II, dan III Newton dengan Markdown, LaTeX/KaTeX, contoh soal, dan pembahasan.
- **Lab virtual** — simulasi canvas Hukum II Newton dengan slider massa, gaya dorong, dan koefisien gesek; vektor gaya, grafik v–t, kontrol Play/Pause/Reset, serta preset percobaan.
- **Kuis interaktif** — pilihan ganda, isian singkat, dan uraian; penilaian otomatis, pembahasan, dan penyimpanan respons.
- **Studio konten** — pembuat materi dan kuis bergaya Google Forms dengan pratinjau sebelum publikasi; dilindungi login guru (email + password) via Supabase Auth.
- **Tema** — mode terang/gelap dan tiga latar (Cosmic Space, Minimalist Lab, Gradient Physics Blue/Aurora), tersimpan di `localStorage`.
- **Responsif** — layout diuji dari 320 px hingga desktop.

## Teknologi

- React 19 + Vite 8
- Tailwind CSS v4
- React Router (`HashRouter`) untuk hosting statis
- **Supabase** (`@supabase/supabase-js`) — PostgreSQL, Auth, dan Row Level Security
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

Konten contoh berada di `src/data/seed.js`. Saat Supabase aktif, konten disimpan di tabel PostgreSQL; jika tabel masih kosong, aplikasi menampilkan data contoh sebagai pratinjau dan Studio dapat memuatnya ke database dengan tombol **Muat data contoh**.

## Supabase (PostgreSQL + Auth)

Aplikasi membaca dua variabel lingkungan:

```bash
# Salin .env.example menjadi .env.local, lalu isi:
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Jika salah satu tidak diisi, aplikasi otomatis memakai **mode demo lokal**: materi/kuis/respons disimpan di `localStorage` browser dan Studio terbuka tanpa login.

### Setup database

1. Buat project di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, jalankan seluruh isi `supabase/schema.sql` (tabel `profiles`, `materials`, `quizzes`, `responses`, trigger, dan kebijakan RLS).
3. Jalankan `supabase/seed.sql` untuk memuat data contoh — atau gunakan tombol **Muat data contoh** di Studio setelah login.

### Membuat akun guru

1. Supabase Dashboard → **Authentication → Users → Add user**, isi email dan password (pilih *Auto Confirm User*).
2. SQL Editor — jadikan guru:

```sql
update public.profiles
set role = 'teacher'
where email = 'email-guru@contoh.sch.id';
```

3. Masuk lewat `/studio` di situs web menggunakan email + password tersebut.

### Keamanan (RLS)

| Tabel | Publik/anon | Guru (`role = 'teacher'`) |
| --- | --- | --- |
| `materials` | hanya baca | baca, tulis, hapus |
| `quizzes` | hanya baca | baca, tulis, hapus |
| `responses` | hanya kirim jawaban | baca, hapus |
| `profiles` | — | baca profil sendiri & semua profil |

Anon key hanya digunakan di sisi klien; seluruh hak akses dikendalikan kebijakan RLS, bukan key.

### Regenerasi seed SQL

Jika konten contoh di `src/data/seed.js` diubah, jalankan:

```bash
npm run seed:sql
```

untuk menulis ulang `supabase/seed.sql`.

## Rute

| Rute | Halaman |
| --- | --- |
| `/` | Beranda |
| `/profil` | Profil |
| `/materi` | Daftar materi |
| `/materi/:slug` | Detail materi |
| `/simulasi` | Lab virtual |
| `/kuis` | Daftar kuis |
| `/kuis/:id` | Pengerjaan kuis |
| `/studio` | Studio konten (admin) |

## Deployment

`vite.config.js` memakai `base: './'`, dan aplikasi memakai `HashRouter`, sehingga hasil build di `dist/` dapat diunggah ke hosting statis apa pun (GitHub Pages, Netlify, Vercel, cPanel) tanpa konfigurasi rewrite.

## Catatan

- Saat Supabase belum dikonfigurasi, Studio berjalan sebagai demo lokal tanpa login; saat Supabase aktif, `/studio` wajib login guru dan menulis langsung ke PostgreSQL.
- Animasi dan efek latar otomatis dikurangi saat pengguna mengaktifkan `prefers-reduced-motion`.
