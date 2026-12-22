// Data profil dapat disesuaikan tanpa menyentuh komponen UI.
// Ganti `photo` dengan path foto, misalnya './profil.jpg' (letakkan foto di folder public).
export const profile = {
  name: 'Komang Citra Ningsih',
  fullName: 'Komang Citra Ningsih',
  shortName: 'Komang Citra',
  role: 'Mahasiswa Pendidikan Fisika',
  tagline: 'Membuat fisika terasa masuk akal — satu eksperimen kecil setiap hari.',
  photo: './profil.jpg', // foto profil di folder public
  email: 'komangcitraningsih@gmail.com',
  whatsapp: '6287749582469', // format internasional tanpa tanda +
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi belajar & proyek media pembelajaran',
  intro:
    'Saya percaya fisika bukan kumpulan rumus untuk dihafal, melainkan cara membaca dunia. Di portal ini, kita akan mengamati, mencoba, dan menemukan sendiri mengapa benda bergerak seperti yang kita lihat.',
  socials: {
    instagram: 'https://instagram.com/ngskm.citraaaa',
    whatsapp: 'https://wa.me/6287749582469',
    email: 'mailto:komangcitraningsih@gmail.com',
  },
  stats: [
    { value: '5', label: 'Semester berjalan' },
    { value: '3', label: 'Modul interaktif' },
    { value: '60', label: 'FPS simulasi' },
    { value: '100%', label: 'Gratis & terbuka' },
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
      period: '2024 — sekarang',
      title: 'S1 Pendidikan Fisika, Universitas Nurul Huda',
      text: 'Mahasiswa semester 5 dengan ketertarikan pada media pembelajaran interaktif dan cara menggambarkan konsep fisika yang abstrak menjadi sesuatu yang terlihat nyata.',
      tag: 'Pendidikan',
    },
    {
      period: 'Sekarang',
      title: 'Portal Fisika Interaktif',
      text: 'Membangun web profil dan portal belajar berisi materi Hukum Newton, lab virtual, serta kuis interaktif — wadah belajar mandiri sekaligus latihan mengemas materi.',
      tag: 'Proyek',
    },
  ],
  focusAreas: [
    {
      title: 'Media Ajar Digital',
      text: 'Mengembangkan simulasi, kuis, dan materi visual yang dapat diakses siswa kapan saja.',
      icon: 'laptop',
    },
    {
      title: 'Eksperimen Sederhana',
      text: 'Menyelidiki fenomena sehari-hari lewat percobaan sederhana untuk menghubungkan teori dengan pengalaman nyata.',
      icon: 'flask',
    },
    {
      title: 'Literasi Sains',
      text: 'Membiasakan diri membaca data, mengevaluasi klaim, dan mengomunikasikan temuan.',
      icon: 'book',
    },
    {
      title: 'Kolaborasi Belajar',
      text: 'Terbuka berdiskusi dan belajar bersama teman mahasiswa maupun guru dalam membangun media ajar.',
      icon: 'users',
    },
  ],
}

export const site = {
  name: 'Fisika by Komang Citra',
  description:
    'Web profil mahasiswa Pendidikan Fisika dan portal pembelajaran interaktif: materi Hukum Newton, simulasi virtual, serta kuis untuk siswa SMA.',
  version: '1.0.0',
  year: 2026,
}
