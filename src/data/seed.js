// Konten awal portal. Saat Supabase belum dikonfigurasi, data ini tersimpan ke
// localStorage (mode demo); saat Supabase aktif, data ini diunggah ke tabel
// PostgreSQL melalui Studio ("Muat data contoh") atau supabase/seed.sql.

export const initialMaterials = [
  {
    id: 'mat-newton-1',
    title: 'Hukum I Newton: Benda Malas Berubah',
    slug: 'hukum-i-newton',
    category: 'Mekanika',
    simulation_type: '',
    excerpt:
      'Kenapa badanmu terdorong ke depan saat bus mengerem mendadak? Jawabannya ada pada inersia — kecenderungan benda untuk mempertahankan keadaannya.',
    content_markdown: String.raw`## Bunyi Hukum I Newton

> **"Jika resultan gaya yang bekerja pada suatu benda sama dengan nol, maka benda yang diam akan tetap diam dan benda yang bergerak akan terus bergerak dengan kecepatan konstan."**

Secara matematis, Hukum I Newton dituliskan sebagai:

$$\sum \vec{F} = 0 \quad \Longrightarrow \quad \vec{v} = \text{konstan}$$

Artinya, selama tidak ada resultan gaya, keadaan gerak benda tidak akan berubah. Benda tidak "malas" dalam arti harfiah — ia hanya **mempertahankan keadaan geraknya**. Sifat ini disebut **inersia** (kelembaman).

## Memahami Inersia

Inersia bergantung pada massa. Semakin besar massa suatu benda, semakin besar kecenderungannya untuk mempertahankan keadaan gerak. Itulah sebabnya mendorong lemari jauh lebih sulit daripada mendorong kursi, meskipun keduanya berada di lantai yang sama.

| Besaran | Peran dalam inersia |
| --- | --- |
| Massa ($m$) | Ukuran kelembaman benda |
| Kecepatan ($\vec{v}$) | Tetap jika $\sum \vec{F} = 0$ |
| Resultan gaya ($\sum \vec{F}$) | Penyebab perubahan keadaan gerak |

## Inersia di sekitar kita

- **Penumpang bus** terdorong ke depan ketika bus mengerem mendadak, karena tubuh masih mempertahankan kecepatan gerak sebelumnya.
- **Koin di atas kertas** tetap di tempatnya ketika kertas ditarik cepat, sebab gaya gesek yang bekerja terlalu singkat untuk mengubah keadaan gerak koin secara signifikan.
- **Kendaraan di jalan lurus** membutuhkan gaya untuk berbelok — tanpa gaya, kendaraan akan terus melaju lurus.
- **Debu yang menempel pada karpet** terlepas saat karpet dipukul, karena debu cenderung tetap diam.

## Percobaan sederhana: koin dan kertas

1. Letakkan koin di atas selembar kertas yang menutupi mulut gelas.
2. Tarik kertas dengan cepat secara horizontal.
3. Amati apa yang terjadi pada koin.

Koin akan jatuh ke dalam gelas. Kertas bergerak cepat, tetapi koin memiliki kecenderungan mempertahankan posisinya karena inersia. Gaya gesek antara koin dan kertas bekerja sangat singkat sehingga perubahan kecepatan koin kecil.

> **Miskonsepsi umum:** "Benda bergerak berarti selalu ada gaya yang mendorongnya." Tidak selalu. Benda dapat bergerak dengan kecepatan konstan tanpa resultan gaya. Gaya diperlukan untuk *mengubah* gerak, bukan untuk *mempertahankan* gerak.

## Kapan Hukum I Newton berlaku?

Hukum ini berlaku pada **kerangka acuan inersial**, yaitu kerangka acuan yang tidak dipercepat. Jika kamu berada di dalam bus yang tiba-tiba mengerem, kamu merasakan "gaya dorong" ke depan — padahal itu efek kerangka acuan yang dipercepat, bukan gaya sungguhan.

## Ringkasan

- Jika $\sum \vec{F} = 0$, benda diam tetap diam atau bergerak lurus dengan kecepatan konstan.
- Inersia adalah kecenderungan benda mempertahankan keadaan geraknya.
- Massa adalah ukuran inersia.
- Gaya bukan syarat agar benda bergerak, melainkan penyebab perubahan gerak.

Selanjutnya, ketika resultan gaya **tidak** nol, gerak benda dijelaskan oleh Hukum II Newton — dan kamu bisa mencobanya langsung di laboratorium virtual.`,
    created_at: '2026-11-09T08:00:00.000Z',
    updated_at: '2026-11-09T08:00:00.000Z',
    read_minutes: 6,
    order: 1,
  },
  {
    id: 'mat-newton-2',
    title: 'Hukum II Newton: Rumus yang Menggerakkan Dunia',
    slug: 'hukum-ii-newton',
    category: 'Mekanika',
    simulation_type: 'newton-second',
    excerpt:
      'F = m · a bukan sekadar hafalan. Ia menjelaskan mengapa truk butuh waktu lebih lama untuk berhenti dibanding sepeda — dan bagaimana gaya gesek mengubah segalanya.',
    content_markdown: String.raw`## Bunyi Hukum II Newton

> **"Percepatan yang dialami suatu benda berbanding lurus dengan resultan gaya yang bekerja padanya dan berbanding terbalik dengan massanya."**

Dalam bentuk vektor:

$$\sum \vec{F} = m \cdot \vec{a}$$

Atau, jika ingin mencari percepatan:

$$\vec{a} = \frac{\sum \vec{F}}{m}$$

Dengan:

- $\sum \vec{F}$ = resultan gaya (N)
- $m$ = massa benda (kg)
- $\vec{a}$ = percepatan ($\text{m/s}^2$)

## Memaknai rumus

Hukum II Newton menyatakan dua hal sekaligus:

1. **Gaya mempercepat benda.** Semakin besar resultan gaya, semakin besar percepatan.
2. **Massa melawan percepatan.** Untuk gaya yang sama, benda bermassa lebih besar mengalami percepatan lebih kecil.

| Situasi | Resultan gaya | Massa | Percepatan |
| --- | --- | --- | --- |
| Dua gaya sama, massa berbeda | Tetap | Lebih besar | Lebih kecil |
| Massa sama, gaya berbeda | Lebih besar | Tetap | Lebih besar |
| Gaya seimbang | Nol | Berapa pun | Nol |

> **Catatan penting:** yang masuk ke rumus adalah **resultan gaya**, bukan satu gaya saja. Jika ada gaya dorong dan gaya gesek, kurangkan keduanya terlebih dahulu.

## Gaya gesek ikut bekerja

Pada permukaan horizontal, gaya normal memenuhi:

$$N = m \cdot g$$

Gaya gesek kinetik dihitung dengan:

$$f_k = \mu_k \cdot N = \mu_k \cdot m \cdot g$$

Sehingga percepatan balok yang didorong mendatar menjadi:

$$a = \frac{F - \mu_k m g}{m}$$

dengan $g \approx 9{,}8\ \text{m/s}^2$ (sering dibulatkan menjadi $10\ \text{m/s}^2$ untuk mempermudah perhitungan).

## Contoh soal 1 — lantai licin

Sebuah balok bermassa $6\ \text{kg}$ didorong dengan gaya $24\ \text{N}$ pada lantai licin. Berapa percepatannya?

$$a = \frac{F}{m} = \frac{24}{6} = 4\ \text{m/s}^2$$

## Contoh soal 2 — lantai kasar

Balok bermassa $5\ \text{kg}$ didorong dengan gaya $30\ \text{N}$. Koefisien gesek kinetik antara balok dan lantai adalah $0{,}2$, serta $g = 10\ \text{m/s}^2$. Tentukan percepatan balok.

**Langkah 1 — hitung gaya normal:**

$$N = m g = 5 \cdot 10 = 50\ \text{N}$$

**Langkah 2 — hitung gaya gesek:**

$$f_k = \mu_k N = 0{,}2 \cdot 50 = 10\ \text{N}$$

**Langkah 3 — hitung resultan gaya:**

$$\sum F = F - f_k = 30 - 10 = 20\ \text{N}$$

**Langkah 4 — hitung percepatan:**

$$a = \frac{20}{5} = 4\ \text{m/s}^2$$

## Langkah sistematis menyelesaikan soal

1. Gambarkan benda dan semua gaya yang bekerja (diagram benda bebas).
2. Tentukan arah positif, biasanya searah gerak.
3. Uraikan gaya pada sumbu horizontal dan vertikal.
4. Hitung resultan gaya pada arah gerak.
5. Gunakan $\sum F = m a$ untuk mencari besaran yang ditanyakan.
6. Periksa satuan dan kelogisan hasilnya.

> **Miskonsepsi umum:** "Massa dan berat itu sama." Tidak. Massa ($m$) adalah jumlah materi dengan satuan kg dan bernilai sama di mana pun. Berat ($w = mg$) adalah gaya gravitasi dengan satuan newton dan bergantung pada percepatan gravitasi setempat.

## Ringkasan

- $\sum \vec{F} = m\vec{a}$ menghubungkan gaya, massa, dan percepatan.
- Gaya gesek mengurangi resultan gaya pada arah gerak.
- Massa mengukur kelembaman; berat adalah gaya gravitasi.
- Percepatan selalu searah dengan resultan gaya.

Gunakan **kalkulator F = m · a** di bawah untuk mencoba angka sendiri, lalu buka **Laboratorium Virtual** dan amati bagaimana perubahan massa, gaya, dan gesekan memengaruhi gerak balok secara langsung.`,
    created_at: '2026-11-09T08:10:00.000Z',
    updated_at: '2026-11-09T08:10:00.000Z',
    read_minutes: 8,
    order: 2,
  },
  {
    id: 'mat-newton-3',
    title: 'Hukum III Newton: Setiap Aksi Punya Reaksi',
    slug: 'hukum-iii-newton',
    category: 'Mekanika',
    simulation_type: 'action-reaction',
    excerpt:
      'Saat kamu melangkah, Bumi mendorongmu ke depan. Saat roket menyemburkan gas ke bawah, roket terdorong ke atas. Inilah pasangan gaya aksi-reaksi.',
    content_markdown: String.raw`## Bunyi Hukum III Newton

> **"Setiap gaya aksi selalu menimbulkan gaya reaksi yang sama besar, tetapi berlawanan arah, dan bekerja pada dua benda yang berbeda."**

Secara matematis:

$$\vec{F}_{\text{aksi}} = -\,\vec{F}_{\text{reaksi}}$$

Tanda negatif menunjukkan arah yang berlawanan, sedangkan besarnya sama:

$$|\vec{F}_{\text{aksi}}| = |\vec{F}_{\text{reaksi}}|$$

## Ciri-ciri pasangan aksi-reaksi

- **Sama besar** — tidak ada yang lebih kuat.
- **Berlawanan arah** — selalu segaris dan berlawanan.
- **Bekerja pada dua benda berbeda** — ini yang paling sering terlewat.
- **Berjenis sama** — jika aksi adalah gaya kontak, reaksinya juga gaya kontak.
- **Muncul bersamaan** — tidak ada aksi yang mendahului reaksi.

## Contoh dalam kehidupan

### Berjalan

Kaki mendorong tanah ke belakang (aksi). Tanah mendorong kaki ke depan (reaksi). Tanpa gesekan antara kaki dan tanah, kita akan terpeleset dan sulit berjalan.

### Roket

Mesin roket menyemburkan gas panas ke bawah (aksi). Gas mendorong roket ke atas (reaksi). Roket dapat bergerak di ruang hampa karena tidak memerlukan udara untuk "mendorong".

### Berenang

Tangan mendorong air ke belakang (aksi), air mendorong tubuh ke depan (reaksi).

### Senapan

Peluru didorong ke depan (aksi), senapan terdorong ke belakang atau disebut *recoil* (reaksi).

## Mengapa aksi-reaksi tidak saling menghilangkan?

Ini pertanyaan yang sangat penting. Dua gaya yang sama besar dan berlawanan arah biasanya saling menghilangkan jika bekerja pada **benda yang sama**. Namun pada pasangan aksi-reaksi, gaya-gaya tersebut bekerja pada **dua benda berbeda**, sehingga tidak bisa dijumlahkan sebagai resultan pada satu benda.

Contoh: ketika kamu mendorong dinding, dinding mendorongmu balik. Gaya pada dinding dan gaya padamu bekerja pada dua objek berbeda. Gaya pada dirimu yang membuatmu terdorong menjauh.

> **Miskonsepsi umum:** "Kalau aksi dan reaksi sama besar, bagaimana bisa ada benda yang bergerak?" Karena gaya aksi dan reaksi bekerja pada benda yang berbeda. Saat kamu berjalan, gaya reaksi dari tanah bekerja padamu, sedangkan gaya aksimu bekerja pada tanah.

## Ringkasan

- Aksi dan reaksi selalu berpasangan, sama besar, berlawanan arah.
- Keduanya bekerja pada benda yang berbeda sehingga tidak saling meniadakan.
- Hukum III Newton menjelaskan bagaimana benda dapat mendorong dirinya sendiri dengan mendorong sesuatu yang lain.

Coba panel interaktif di bawah untuk melihat bagaimana pasangan gaya bekerja pada dua benda yang berbeda.`,
    created_at: '2026-11-09T08:20:00.000Z',
    updated_at: '2026-11-09T08:20:00.000Z',
    read_minutes: 6,
    order: 3,
  },
]

export const initialQuizzes = [
  {
    id: 'quiz-newton-dasar',
    material_id: 'mat-newton-1',
    title: 'Kuis Hukum Newton',
    description:
      'Uji pemahamanmu tentang Hukum I, II, dan III Newton. Terdapat soal pilihan ganda, isian singkat, dan uraian.',
    created_at: '2026-11-09T09:00:00.000Z',
    questions: [
      {
        id: 'q1',
        question_type: 'multiple_choice',
        question_text:
          'Sebuah buku diam di atas meja. Menurut Hukum I Newton, pernyataan yang paling tepat adalah …',
        options: [
          'Gaya normal lebih besar daripada berat buku.',
          'Resultan gaya yang bekerja pada buku sama dengan nol.',
          'Tidak ada gaya yang bekerja pada buku.',
          'Buku akan bergerak karena pengaruh gravitasi.',
        ],
        correct_answer: '1',
        explanation:
          'Buku diam karena gaya normal dan beratnya seimbang. Resultan gaya nol, sehingga keadaan gerak buku tidak berubah.',
      },
      {
        id: 'q2',
        question_type: 'number',
        question_text:
          'Sebuah balok bermassa 4 kg didorong dengan gaya 20 N pada lantai licin. Berapa percepatan balok? (m/s²)',
        options: [],
        correct_answer: '5',
        explanation: 'a = F / m = 20 / 4 = 5 m/s².',
      },
      {
        id: 'q3',
        question_type: 'multiple_choice',
        question_text:
          'Seseorang berjalan di atas tanah. Pasangan gaya aksi-reaksi yang benar adalah …',
        options: [
          'Gaya kaki mendorong tanah dan gaya tanah mendorong kaki.',
          'Berat badan dan gaya normal.',
          'Gaya dorong otot dan gaya gesek.',
          'Gaya gravitasi dan gaya otot.',
        ],
        correct_answer: '0',
        explanation:
          'Kaki mendorong tanah ke belakang (aksi), tanah mendorong kaki ke depan (reaksi). Keduanya bekerja pada benda berbeda.',
      },
      {
        id: 'q4',
        question_type: 'essay',
        question_text:
          'Sebutkan satu contoh Hukum I Newton dalam kehidupan sehari-hari, lalu jelaskan mengapa peristiwa tersebut termasuk inersia.',
        options: [],
        correct_answer: '',
        explanation:
          'Contoh: penumpang terdorong ke depan saat bus mengerem. Tubuh masih mempertahankan kecepatan geraknya, sehingga cenderung terus bergerak ke depan.',
      },
      {
        id: 'q5',
        question_type: 'number',
        question_text:
          'Balok bermassa 10 kg berada di lantai dengan koefisien gesek kinetik 0,2 dan g = 10 m/s². Berapa besar gaya gesek kinetiknya? (N)',
        options: [],
        correct_answer: '20',
        explanation: 'f = μ · m · g = 0,2 × 10 × 10 = 20 N.',
      },
      {
        id: 'q6',
        question_type: 'multiple_choice',
        question_text: 'Jika resultan gaya pada suatu benda bernilai nol, maka …',
        options: [
          'Benda pasti dalam keadaan diam.',
          'Benda diam atau bergerak dengan kecepatan konstan.',
          'Benda pasti mengalami percepatan.',
          'Massa benda berubah menjadi nol.',
        ],
        correct_answer: '1',
        explanation:
          'Resultan gaya nol tidak selalu berarti diam. Benda bisa bergerak lurus dengan kecepatan konstan.',
      },
    ],
  },
  {
    id: 'quiz-newton-2',
    material_id: 'mat-newton-2',
    title: 'Latihan Hukum II Newton',
    description:
      'Latihan perhitungan resultan gaya, percepatan, dan pengaruh gaya gesek. Siapkan kalkulator dan kertas coret-coret.',
    created_at: '2026-11-09T09:20:00.000Z',
    questions: [
      {
        id: 'q1',
        question_type: 'multiple_choice',
        question_text: 'Rumus Hukum II Newton yang benar adalah …',
        options: [
          'ΣF = m / a',
          'ΣF = m · a',
          'ΣF = a / m',
          'ΣF = m + a',
        ],
        correct_answer: '1',
        explanation: 'Resultan gaya berbanding lurus dengan massa dan percepatan: ΣF = m · a.',
      },
      {
        id: 'q2',
        question_type: 'number',
        question_text:
          'Sebuah benda bermassa 6 kg mengalami resultan gaya 30 N. Berapa percepatannya? (m/s²)',
        options: [],
        correct_answer: '5',
        explanation: 'a = ΣF / m = 30 / 6 = 5 m/s².',
      },
      {
        id: 'q3',
        question_type: 'number',
        question_text:
          'Benda bermassa 2 kg bergerak dengan percepatan 3 m/s². Berapa resultan gaya yang bekerja? (N)',
        options: [],
        correct_answer: '6',
        explanation: 'ΣF = m · a = 2 × 3 = 6 N.',
      },
      {
        id: 'q4',
        question_type: 'number',
        question_text:
          'Balok 4 kg didorong dengan gaya 24 N pada lantai dengan μ = 0,25 dan g = 10 m/s². Berapa percepatan balok? (m/s²)',
        options: [],
        correct_answer: '3.5',
        explanation:
          'Gaya gesek = 0,25 × 4 × 10 = 10 N. Resultan gaya = 24 − 10 = 14 N. a = 14 / 4 = 3,5 m/s².',
      },
      {
        id: 'q5',
        question_type: 'essay',
        question_text: 'Jelaskan perbedaan antara massa dan berat, serta sebutkan satuannya.',
        options: [],
        correct_answer: '',
        explanation:
          'Massa adalah ukuran jumlah materi/kelembaman dengan satuan kg dan nilainya tetap. Berat adalah gaya gravitasi yang bekerja pada benda, dirumuskan w = m · g, dengan satuan newton (N) dan bergantung pada percepatan gravitasi.',
      },
    ],
  },
]

export const seedMeta = {
  version: 1,
  seeded_at: '2026-11-09T00:00:00.000Z',
}
