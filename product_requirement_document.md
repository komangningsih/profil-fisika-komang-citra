# Product Requirement Document (PRD)
**Nama Proyek:** Web Profil Guru Fisika & Portal Pembelajaran Interaktif  
**Target Pengguna:** Siswa SMA, Guru, dan Masyarakat Umum  
**Penulis / Pemilik Proyek:** Komang Citra Ningsih (Mahasiswa Pendidikan Fisika semester 5, Universitas Nurul Huda)  
**Versi Dokumen:** 1.0  
**Tanggal:** 9 November 2026  

---

## 1. Ringkasan Eksekutif & Visi Proyek
Platform web ini dirancang sebagai situs profil profesional untuk Ibu **Komang Citra Ningsih** sekaligus portal pembelajaran fisika interaktif yang menarik, modern, dan edukatif. Web ini bertujuan untuk mengubah persepsi fisika dari pelajaran yang rumit menjadi subjek yang menyenangkan dan visual melalui simulasi interaktif.

Platform ini mencakup personal branding, penyampaian materi (diawali dengan Hukum Newton), simulasi virtual interaktif yang sangat lancar, serta modul pengelolaan konten mandiri layaknya Google Forms untuk penambahan materi dan kuis secara dinamis di masa depan.

---

## 2. Persyaratan Fitur Utama (Core Features)

### 2.1 UI/UX & Tema Dinamis
* **Karakter Visual Fisika:** Desain modern dengan nuansa sains interaktif (elemen visual atom, vektor gaya, lintasan orbit, dan ilustrasi fisika).
* **Fitur Custom Theme & Background:**
  * Toggle *Light Mode* / *Dark Mode*.
  * Pilihan latar belakang tema khusus: *Cosmic Space*, *Minimalist Lab*, dan *Gradient Physics Blue*.
  * Pengaturan tema tersimpan secara otomatis pada browser pengguna (*Local Storage*).
* **Desain Responsif:** Tampilan adaptif penuh untuk smartphone, tablet, dan laptop/desktop.

### 2.2 Halaman Profil Guru (About Me)
* **Hero Section:** Foto profil profesional Ibu Komang Citra Ningsih, nama lengkap, gelar, dan *tagline* pengajaran.
* **Biografi & Rekam Jejak:** Pengalaman mengajar, filosofi edukasi, dan pencapaian.
* **Kontak & Media Sosial:** Formulir kontak interaktif, alamat email, serta tautan media sosial.

### 2.3 Halaman Materi Fisika (Fokus Awal: Hukum Newton)
* **Modul Materi Hukum Newton:**
  * **Hukum I Newton (Inersia):** Penjelasan konsep $F_{\text{total}} = 0$ beserta contoh aplikasi kehidupan nyata.
  * **Hukum II Newton (Percepatan & Gaya):** Kalkulator interaktif dan visualisasi rumus $F = m \cdot a$.
  * **Hukum III Newton (Aksi-Reaksi):** Penjelasan dan visualisasi pasangan gaya $F_{\text{aksi}} = -F_{\text{reaksi}}$.
* **Format Penulisan:** Mendukung penulisan rumus fisika presisi menggunakan LaTeX (misal: $\sum \vec{F} = m \cdot \vec{a}$).

### 2.4 Simulasi Virtual Interaktif (Virtual Physics Lab)
* **Kinerja Tinggi:** Simulasi berjalan pada *frame rate* tinggi (60 FPS) tanpa lag pada berbagai perangkat.
* **Kontrol Interaktif:**
  * Slider penyesuaian nilai **Massa ($m$)**, **Gaya Dorong ($F$)**, dan **Koefisien Gesek ($\mu$)**.
* **Visualisasi Real-Time:**
  * Vektor gaya (panah arah & besaran gaya) yang berubah ukuran secara *real-time* saat slider digeser.
  * Grafik perubahan kecepatan terhadap waktu ($v-t$) dan nilai percepatan ($a$) yang dihitung otomatis.
* **Kontrol Simulasi:** Tombol *Play*, *Pause*, dan *Reset*.

### 2.5 Modul Manajemen Content & Quiz (Fitur ala Google Form)
* **Form Builder Dinamis:** Antarmuka khusus admin (Ibu Komang) untuk menambah materi baru dan membuat kuis/latihan soal tanpa mengedit kode web.
* **Tipe Input:**
  * Input Judul Materi & Deskripsi (Support Markdown & Math/LaTeX).
  * Pembuat Soal Pilihan Ganda & Isian Singkat.
  * Preview langsung sebelum materi/kuis dipublikasikan.

---

## 3. Arsitektur & Rekomendasi Tech Stack

### Front-End (Antarmuka Pengguna)
* **Framework Utama:** **React.js (menggunakan Vite)** atau **Next.js**
  * *Alasan:* Sangat cepat, efisien mengelola *state* simulasi interaktif, serta mendukung pengembangan komponen tema yang modular.
* **Styling & UI:** **Tailwind CSS** + **Lucide Icons** (Memudahkan kustomisasi warna/tema dinamis).
* **Physics & Canvas Engine:** **HTML5 Canvas API** disatukan dengan **Matter.js** (Physics engine 2D) untuk menjamin simulasi Hukum Newton berjalan lancar.
* **Formula Rendering:** **KaTeX** atau **MathJax** untuk menampilkan rumus fisika.

### Back-End & Database
* **Backend as a Service:** **Supabase** (PostgreSQL + Auth + Row Level Security)
  * Memilih PostgreSQL untuk keandalan penyimpanan data terstruktur seperti akun pengguna, materi pembelajaran, struktur kuis, dan respon siswa — tanpa perlu memelihara server Express sendiri.
  * Frontend React memanggil Supabase secara langsung melalui `@supabase/supabase-js`; hak akses dikendalikan kebijakan RLS (publik hanya membaca materi/kuis, siswa anonim hanya mengirim respons, guru memegang kontrol penuh).

---

## 4. Perancangan Skema Database (PostgreSQL / Supabase)

Implementasi lengkap (tabel, trigger, dan RLS) tersedia di `supabase/schema.sql`.

```sql
-- 1. Profil Guru / Siswa (mirror auth.users)
create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    email text,
    full_name text,
    role text not null default 'student' check (role in ('teacher', 'student')),
    created_at timestamptz not null default now()
);

-- 2. Materi Fisika Dinamis
create table public.materials (
    id text primary key,
    title text not null,
    slug text not null unique,
    category text not null default 'Mekanika',
    content_markdown text not null default '',
    read_minutes integer not null default 5,
    display_order integer not null default 99,
    simulation_type text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- 3. Kuis (pertanyaan disimpan sebagai jsonb, mirip Google Form)
create table public.quizzes (
    id text primary key,
    material_id text references public.materials (id) on delete set null,
    title text not null,
    description text not null default '',
    questions jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

-- 4. Jawaban Siswa (answers disimpan sebagai jsonb)
create table public.responses (
    id text primary key,
    quiz_id text references public.quizzes (id) on delete cascade,
    quiz_title text not null default '',
    student_name text not null,
    answers jsonb not null default '{}'::jsonb,
    correct integer not null default 0,
    total integer not null default 0,
    percent integer not null default 0,
    submitted_at timestamptz not null default now()
);
```

Tema dan latar (preferensi tampilan) tetap disimpan di `localStorage` browser masing-masing pengunjung sehingga situs publik tidak memerlukan login.

---

## 5. Tahapan Pengembangan (Roadmap untuk AI Developer)

1. **Fase 1: Setup Front-End & Halaman Profil**
   * Setup React/Next.js dengan Tailwind CSS.
   * Buat *Theme Switcher* (Light, Dark, Cosmic background).
   * Bangun halaman profil interaktif Ibu Komang Citra Ningsih.

2. **Fase 2: Modul Pembelajaran & Simulasi Virtual Hukum Newton**
   * Integrasikan KaTeX untuk rendering LaTeX pada materi Hukum I, II, dan III Newton.
   * Kembangkan kanvas simulasi fisika menggunakan Matter.js / Canvas API dengan slider kontrol gaya, massa, dan gesekan secara *real-time*.

3. **Fase 3: Integrasi Supabase (PostgreSQL + Auth)**
   * Jalankan `supabase/schema.sql` (tabel, trigger, dan kebijakan RLS) pada project Supabase.
   * Autentikasi guru memakai Supabase Auth email + password; peran `teacher` diberikan pada tabel `profiles`.

4. **Fase 4: Antarmuka Form Builder (Google Form Analogy)**
   * Bangun antarmuka Dashboard Guru untuk membuat materi baru dan menyusun kuis interaktif secara dinamis dari halaman web.