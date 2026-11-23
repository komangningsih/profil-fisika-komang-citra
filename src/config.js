// Data profil dapat disesuaikan tanpa menyentuh komponen UI.
// Ganti `photo` dengan path foto, misalnya './profil.jpg' (letakkan foto di folder public).
export const profile = {
  name: 'Komang Citra Ningsih',
  fullName: 'Komang Citra Ningsih, S.Pd.',
  shortName: 'Komang Citra',
  role: 'Guru Fisika SMA',
  tagline: 'Membuat fisika terasa masuk akal — satu eksperimen kecil setiap hari.',
  photo: './profil.jpg', // foto profil di folder public
  email: 'halo@komangcitra.id',
  location: 'Bali, Indonesia',
  availability: 'Terbuka untuk kolaborasi pembelajaran & literasi sains',
  intro:
    'Saya percaya fisika bukan kumpulan rumus untuk dihafal, melainkan cara membaca dunia. Di ruang kelas dan laboratorium virtual ini, kita akan mengamati, mencoba, dan menemukan sendiri mengapa benda bergerak seperti yang kita lihat.',
  socials: {
    instagram: 'https://instagram.com/komangcitra',
    youtube: 'https://youtube.com/@komangcitra',
    linkedin: 'https://linkedin.com/in/komangcitra',
  },
  stats: [
    { value: '8+', label: 'Tahun mengajar' },
    { value: '3', label: 'Modul interaktif' },
    { value: '60', label: 'FPS simulasi' },
    { value: '100%', label: 'Berbasis eksperimen' },
  ],
  philosophy: [
    {
      title: 'Mulai dari rasa ingin tahu',
      text: 'Pertanyaan "kok bisa?" adalah pintu masuk terbaik sebelum rumus. Setiap materi dibuka dengan fenomena yang bisa dikenali siswa.',
    },
    {
      title: 'Lihat, coba, baru simpulkan',
      text: 'Simulasi dan percobaan sederhana memberi siswa pengalaman langsung sebelum mereka menyusun kesimpulan matematis.',
    },
    {
      title: 'Rumus adalah bahasa, bukan tujuan',
      text: 'Notasi matematis dipakai untuk menjelaskan pola, bukan sekadar dihafal. Setiap simbol punya makna fisik.',
    },
  ],
  timeline: [
    {
      period: '2021 — sekarang',
      title: 'Guru Fisika SMA',
      text: 'Merancang pembelajaran fisika berbasis fenomena, eksperimen, dan simulasi digital. Mengembangkan modul ajar serta asesmen yang berpusat pada siswa.',
      tag: 'Mengajar',
    },
    {
      period: '2018 — 2021',
      title: 'Pembina Karya Ilmiah & Olimpiade',
      text: 'Mendampingi siswa menyusun penelitian sederhana dan mempersiapkan olimpiade sains. Fokus pada penalaran, bukan sekadar latihan soal.',
      tag: 'Pembinaan',
    },
    {
      period: '2016 — 2018',
      title: 'Asisten Laboratorium Fisika',
      text: 'Mengelola praktikum, menyusun panduan percobaan, dan membantu mahasiswa memahami pengukuran serta ketidakpastian.',
      tag: 'Laboratorium',
    },
    {
      period: '2012 — 2016',
      title: 'S1 Pendidikan Fisika',
      text: 'Menempuh studi pendidikan fisika dengan ketertarikan pada media pembelajaran dan visualisasi konsep abstrak.',
      tag: 'Pendidikan',
    },
  ],
  focusAreas: [
    {
      title: 'Pembinaan Olimpiade',
      text: 'Menemani siswa mengeksplorasi soal-soal non-rutin dan membangun strategi berpikir fisika.',
      icon: 'trophy',
    },
    {
      title: 'Media Ajar Digital',
      text: 'Mengembangkan simulasi, kuis, dan materi visual yang dapat diakses siswa kapan saja.',
      icon: 'laptop',
    },
    {
      title: 'Literasi Sains',
      text: 'Membiasakan siswa membaca data, mengevaluasi klaim, dan mengomunikasikan temuan.',
      icon: 'book',
    },
    {
      title: 'Kolaborasi Guru',
      text: 'Berbagi praktik baik pembelajaran fisika lewat komunitas dan pelatihan guru.',
      icon: 'users',
    },
  ],
}

export const site = {
  name: 'Fisika by Komang Citra',
  description:
    'Web profil guru Fisika dan portal pembelajaran interaktif: materi Hukum Newton, simulasi virtual, serta kuis untuk siswa SMA.',
  version: '1.0.0',
  year: 2026,
}
