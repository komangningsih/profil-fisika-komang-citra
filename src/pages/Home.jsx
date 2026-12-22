import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Mail,
  Quote,
  Sparkles,
  Wand2,
} from 'lucide-react'
import { profile } from '../config'
import { useContent } from '../lib/content'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { HeroVisual as HeroVisualComponent } from '../components/ProfileVisual'
import MaterialCard from '../components/MaterialCard'
import SimulationTeaser from '../components/SimulationTeaser'

const tickerItems = [
  'ΣF = m · a',
  'Inersia',
  'Aksi — Reaksi',
  'Grafik v–t',
  'Hukum Newton',
  'KaTeX',
  'Simulasi 60 FPS',
  'Massa & percepatan',
]

export default function Home() {
  const { materials, quizzes } = useContent()
  const featured = materials.slice(0, 3)
  const quizCountFor = (materialId) => quizzes.filter((quiz) => quiz.material_id === materialId).length

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="hero-grid">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent)_26%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_7%,transparent)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  </span>
                  Portal Fisika Interaktif
                </span>
              </Reveal>

              <Reveal delay={1}>
                <h1 className="h-display hero-title mt-6 text-[var(--text)]">
                  Fisika bukan hafalan.
                  <br />
                  <span className="text-gradient">Ia cara membaca dunia.</span>
                </h1>
              </Reveal>

              <Reveal delay={2}>
                <p className="lede mt-6 max-w-[540px] text-[15px]">
                  Belajar Hukum Newton lewat cerita, eksperimen, dan simulasi yang bisa kamu geser
                  sendiri. Lihat gaya bekerja, ubah variabelnya, lalu temukan kesimpulanmu.
                </p>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link to="/materi" className="btn btn-primary btn-lg">
                    <BookOpen className="h-4 w-4" />
                    Mulai belajar
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg"
                  >
                    <FlaskConical className="h-4 w-4 text-[var(--accent)]" />
                    Coba lab virtual
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={3}>
                <Link
                  to="/profil"
                  className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] px-3 py-2 transition hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--border))]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-[var(--font-display)] text-[11px] font-bold text-[var(--accent)]">
                    KCN
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold text-[var(--text)]">
                      {profile.fullName}
                    </span>
                    <span className="block text-[10px] text-[var(--text-muted)]">
                      {profile.role} · kenali lebih dekat
                    </span>
                  </span>
                  <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[var(--text-muted)]" />
                </Link>
              </Reveal>

              <Reveal delay={4}>
                <div className="mt-10 grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text)]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-[var(--text-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <HeroVisualComponent />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_22%,transparent)] py-3">
        <div className="marquee-track items-center gap-10">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10 pr-10" aria-hidden={copy === 1}>
              {tickerItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex shrink-0 items-center gap-3 whitespace-nowrap font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  <span className="h-1 w-1 rounded-full bg-[var(--accent)] opacity-60" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Cara belajar"
              title={
                <>
                  Tiga cara memahami fisika,
                  <br className="hidden sm:block" /> tanpa merasa sedang menghafal.
                </>
              }
              description="Setiap modul menghubungkan konsep, visualisasi, dan latihan. Kamu bisa mulai dari mana saja — tetapi urutan materi Hukum Newton akan terasa lebih runtut."
              action={
                <Link to="/profil" className="btn btn-secondary btn-sm">
                  Pendekatan belajar
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                label: 'Materi visual',
                title: 'Konsep dibuka dengan fenomena',
                text: 'Rumus hadir setelah kamu melihat masalahnya. Dilengkapi notasi LaTeX yang rapi dan contoh kehidupan nyata.',
                to: '/materi',
                cta: 'Jelajahi modul',
                tag: `${materials.length} modul Hukum Newton`,
              },
              {
                icon: FlaskConical,
                label: 'Lab virtual',
                title: 'Geser variabel, lihat reaksinya',
                text: 'Massa, gaya, dan gesekan berubah secara real-time. Vektor gaya dan grafik kecepatan ikut bergerak bersamamu.',
                to: '/simulasi',
                cta: 'Buka laboratorium',
                tag: '60 FPS · Canvas',
                featured: true,
              },
              {
                icon: ClipboardCheck,
                label: 'Kuis reflektif',
                title: 'Uji pemahaman, bukan hafalan',
                text: 'Pilihan ganda, isian singkat, dan uraian. Dapatkan nilai otomatis serta pembahasan untuk setiap soal.',
                to: '/kuis',
                cta: 'Lihat kuis',
                tag: `${quizzes.length} kuis tersedia`,
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.label} delay={index + 1}>
                  <Link
                    to={feature.to}
                    className={`card card-hover group relative flex h-full flex-col overflow-hidden p-6 ${
                      feature.featured
                        ? 'border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] ring-glow'
                        : ''
                    }`}
                  >
                    {feature.featured && (
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_60%)]" />
                    )}
                    <div className="relative flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-[var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="relative mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
                      {feature.label}
                    </p>
                    <h3 className="h-card relative mt-2 text-[17px] text-[var(--text)]">
                      {feature.title}
                    </h3>
                    <p className="relative mt-2 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                      {feature.text}
                    </p>
                    <div className="relative mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-[11px] font-semibold text-[var(--text)]">
                      <span className="inline-flex items-center gap-1.5 transition group-hover:gap-2.5 group-hover:text-[var(--accent)]">
                        {feature.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[9px] font-normal text-[var(--text-muted)]">{feature.tag}</span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Materi pilihan"
              title="Tiga hukum yang menggerakkan dunia."
              description="Pahami dasar mekanika melalui urutan yang saling terhubung. Setiap modul dilengkapi contoh, rumus, dan tautan ke simulasi."
              action={
                <Link to="/materi" className="btn btn-secondary btn-sm">
                  Semua materi
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featured.map((material, index) => (
              <Reveal key={material.id} delay={index + 1}>
                <MaterialCard
                  material={material}
                  index={index}
                  quizCount={quizCountFor(material.id)}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="card overflow-hidden">
            <div className="grid items-center gap-0 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="relative p-6 sm:p-9 md:p-11">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,color-mix(in_srgb,var(--accent-2)_9%,transparent),transparent_60%)]" />
                <Reveal>
                  <span className="eyebrow">Virtual physics lab</span>
                  <h2 className="h-section mt-3 text-[var(--text)]">
                    Jangan hanya membaca rumus.
                    <br />
                    <span className="text-gradient">Buat benda itu bergerak.</span>
                  </h2>
                  <p className="lede mt-4 max-w-lg text-[14px]">
                    Laboratorium virtual Hukum II Newton memberi kamu kendali penuh atas massa,
                    gaya dorong, dan koefisien gesek. Setiap perubahan langsung terlihat pada vektor
                    gaya, kecepatan, dan grafik v–t.
                  </p>

                  <ul className="mt-6 grid gap-2.5 text-[12px] text-[var(--text-soft)]">
                    {[
                      'Vektor gaya berubah ukuran secara real-time.',
                      'Grafik kecepatan terhadap waktu terekam otomatis.',
                      'Mode play, pause, dan reset untuk eksperimen berulang.',
                      'Preset lantai licin, gesekan tinggi, dan beban berat.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-[var(--accent)]">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link to="/simulasi" className="btn btn-primary">
                      <FlaskConical className="h-4 w-4" />
                      Buka laboratorium
                    </Link>
                    <Link
                      to="/materi/hukum-ii-newton"
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-soft)] transition hover:gap-2.5 hover:text-[var(--accent)]"
                    >
                      Baca teorinya dulu
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={2} className="p-4 pt-0 sm:p-6 lg:p-7 lg:pl-0">
                <SimulationTeaser />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_35%,transparent)] px-6 py-10 backdrop-blur md:px-12 md:py-14">
              <div className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_68%)] blur-2xl" />
              <Quote className="absolute right-8 top-8 h-16 w-16 text-[var(--accent)] opacity-10" />
              <div className="relative mx-auto max-w-3xl text-center">
                <span className="eyebrow justify-center">Catatan dari kelas</span>
                <blockquote className="h-display mt-4 text-[clamp(1.35rem,3vw,2rem)] leading-snug text-[var(--text)]">
                  “Fisika tidak dimulai dari rumus. Ia dimulai dari rasa penasaran: mengapa benda
                  jatuh, mengapa langit tetap gelap, mengapa dunia bisa bergerak. Rumus adalah cara
                  kita menuliskan jawabannya.”
                </blockquote>
                <div className="mt-6 flex flex-col items-center justify-center gap-1">
                  <span className="font-[var(--font-display)] text-sm font-semibold text-[var(--text)]">
                    {profile.fullName}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {profile.role}
                  </span>
                </div>
                <Link
                  to="/profil"
                  className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)] transition hover:gap-2.5"
                >
                  Kenali lebih dekat
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="card card-hover relative flex h-full flex-col overflow-hidden p-7 md:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_65%)] blur-2xl" />
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <h3 className="h-card mt-5 text-xl text-[var(--text)]">
                  Sudah paham? Saatnya menguji diri.
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                  Kerjakan kuis Hukum Newton dengan penilaian otomatis dan pembahasan langkah demi
                  langkah. Tidak ada tekanan — kamu bisa mengulang sebanyak yang diperlukan.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {quizzes.slice(0, 2).map((quiz) => (
                    <span key={quiz.id} className="chip">
                      {quiz.title}
                    </span>
                  ))}
                </div>
                <Link to="/kuis" className="btn btn-primary btn-sm mt-6 w-fit">
                  Lihat semua kuis
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="card card-hover relative flex h-full flex-col overflow-hidden p-7 md:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent-2)_16%,transparent),transparent_65%)] blur-2xl" />
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent-2)_25%,var(--border))] bg-[color-mix(in_srgb,var(--accent-2)_9%,transparent)] text-[var(--accent-2)]">
                  <Wand2 className="h-5 w-5" />
                </span>
                <h3 className="h-card mt-5 text-xl text-[var(--text)]">
                  Untuk guru: kelola konten tanpa kode.
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                  Studio konten ala Google Forms. Tambah materi dengan Markdown & LaTeX, susun soal,
                  pratinjau, lalu publikasikan langsung. Data tersimpan di browser untuk demo ini.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  <span className="chip chip-accent">Materi dinamis</span>
                  <span className="chip chip-accent">Quiz builder</span>
                  <span className="chip">Preview</span>
                  <span className="chip">Respons siswa</span>
                </div>
                <Link to="/studio" className="btn btn-secondary btn-sm mt-6 w-fit">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Buka studio konten
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--accent)_24%,var(--border))] bg-[linear-gradient(120deg,color-mix(in_srgb,var(--accent)_12%,transparent),color-mix(in_srgb,var(--accent-2)_9%,transparent),transparent)] p-7 md:p-10">
              <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]" />
              <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="eyebrow">Mari terhubung</span>
                  <h2 className="h-section mt-3 max-w-xl text-[var(--text)]">
                    Ada pertanyaan fisika yang belum terjawab?
                  </h2>
                  <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[var(--text-soft)]">
                    Kirim pesan untuk kolaborasi pembelajaran, berbagi ide eksperimen, atau sekadar
                    mendiskusikan konsep yang membuat penasaran.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary">
                    <Mail className="h-4 w-4" />
                    Kirim email
                  </a>
                  <Link to="/profil" className="btn btn-secondary">
                    <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                    Profil
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
