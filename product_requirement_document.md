# Product Requirement Document (PRD)
**Nama Proyek:** Web Profil Guru Fisika & Portal Pembelajaran Interaktif  
**Target Pengguna:** Siswa SMA, Guru, dan Masyarakat Umum  
**Penulis / Pemilik Proyek:** Komang Citra Ningsih, S.Pd. (Guru Mata Pelajaran Fisika SMA)  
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
* **Runtime / Framework:** **Node.js (Express.js)**
* **Database:** **MySQL**
  * Memilih MySQL untuk keandalan penyimpanan data terstruktur seperti akun pengguna, materi pembelajaran, struktur kuis, dan respon siswa.

---

## 4. Perancangan Skema Database (MySQL)

```sql
-- 1. Tabel User (Admin / Guru)
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'student') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Pengaturan Tema & Background
CREATE TABLE user_preferences (
    preference_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    theme_mode VARCHAR(20) DEFAULT 'dark',
    background_style VARCHAR(50) DEFAULT 'cosmic',
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 3. Tabel Materi Fisika Dinamis
CREATE TABLE physics_materials (
    material_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    category VARCHAR(50) DEFAULT 'Mekanika',
    content_markdown TEXT NOT NULL,
    simulation_type VARCHAR(50) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Tabel Form / Kuis (Mirip Google Form)
CREATE TABLE quiz_forms (
    form_id INT AUTO_INCREMENT PRIMARY KEY,
    material_id INT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    created_by INT,
    FOREIGN KEY (material_id) REFERENCES physics_materials(material_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(user_id)
);

-- 5. Tabel Pertanyaan Kuis
CREATE TABLE quiz_questions (
    question_id INT AUTO_INCREMENT PRIMARY KEY,
    form_id INT NOT NULL,
    question_text TEXT NOT NULL,
    question_type ENUM('multiple_choice', 'essay', 'number') NOT NULL,
    options_json JSON NULL,
    correct_answer VARCHAR(255) NULL,
    FOREIGN KEY (form_id) REFERENCES quiz_forms(form_id) ON DELETE CASCADE
);

-- 6. Tabel Jawaban Siswa
CREATE TABLE form_responses (
    response_id INT AUTO_INCREMENT PRIMARY KEY,
    form_id INT NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    answers_json JSON NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (form_id) REFERENCES quiz_forms(form_id) ON DELETE CASCADE
);
```

---

## 5. Tahapan Pengembangan (Roadmap untuk AI Developer)

1. **Fase 1: Setup Front-End & Halaman Profil**
   * Setup React/Next.js dengan Tailwind CSS.
   * Buat *Theme Switcher* (Light, Dark, Cosmic background).
   * Bangun halaman profil interaktif Ibu Komang Citra Ningsih.

2. **Fase 2: Modul Pembelajaran & Simulasi Virtual Hukum Newton**
   * Integrasikan KaTeX untuk rendering LaTeX pada materi Hukum I, II, dan III Newton.
   * Kembangkan kanvas simulasi fisika menggunakan Matter.js / Canvas API dengan slider kontrol gaya, massa, dan gesekan secara *real-time*.

3. **Fase 3: Integration Back-End & Database MySQL**
   * Buat server Express.js dan koneksikan ke database MySQL.
   * Buat REST API untuk Autentikasi Admin, CRUD Materi, dan CRUD Form Kuis.

4. **Fase 4: Antarmuka Form Builder (Google Form Analogy)**
   * Bangun antarmuka Dashboard Guru untuk membuat materi baru dan menyusun kuis interaktif secara dinamis dari halaman web.