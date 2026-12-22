import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  BookOpen,
  FlaskConical,
  Gauge,
  Info,
  Lightbulb,
  ListChecks,
  Play,
  TrendingUp,
  Wind,
  Zap,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ForceSimulator from '../components/ForceSimulator'
import PhetLab from '../components/PhetLab'

export default function Simulation() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-8 pt-12 md:pt-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <Reveal>
              <span className="eyebrow">Virtual physics lab</span>
              <h1 className="h-display mt-4 max-w-3xl text-[clamp(2.3rem,5vw,3.6rem)] text-[var(--text)]">
                Laboratorium fisika lengkap.
                <br />
                <span className="text-gradient">Geser. Amati. Simpulkan.</span>
              </h1>
              <p className="lede mt-4 max-w-2xl text-[14px]">
                Dimulai dari lab Hukum II Newton buatan sendiri, lalu lanjut ke{' '}
                <strong className="font-semibold text-[var(--text)]">
                  38 simulasi PhET untuk seluruh topik fisika
                </strong>{' '}
                — mekanika, gelombang, optika, listrik-magnet, termodinamika, fluida, hingga fisika
                modern.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">
                  <Zap className="h-3 w-3" />
                  60 FPS
                </span>
                <span className="chip">
                  <Activity className="h-3 w-3 text-[var(--accent)]" />
                  Canvas API
                </span>
                <span className="chip">
                  <FlaskConical className="h-3 w-3 text-[var(--accent-2)]" />
                  38 simulasi PhET
                </span>
                <span className="chip">
                  <Wind className="h-3 w-3 text-[var(--force)]" />
                  Gaya gesek
                </span>
                <span className="chip">
                  <TrendingUp className="h-3 w-3 text-[var(--accent-2)]" />
                  Grafik v–t
                </span>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="flex gap-2">
                <Link to="/materi/hukum-ii-newton" className="btn btn-secondary btn-sm">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Baca teori
                </Link>
                <Link to="/kuis" className="btn btn-primary btn-sm">
                  <ListChecks className="h-3.5 w-3.5" />
                  Uji pemahaman
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-12">
        <Reveal>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <FlaskConical className="h-3.5 w-3.5 text-[var(--accent)]" />
              Percobaan: balok di atas lantai horizontal
            </div>
            <span className="font-[var(--font-mono)] text-[9px] text-[var(--text-muted)]">
              g = 9,8 m/s² · tanpa hambatan udara
            </span>
          </div>
          <ForceSimulator />
        </Reveal>
      </section>

      <PhetLab />

      <section className="section-tight border-t border-[var(--border)]">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Panduan singkat"
              title="Cara membaca laboratorium ini."
              description="Tiga hal utama yang perlu kamu perhatikan saat menggeser slider."
            />
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Gauge,
                title: 'Vektor gaya',
                text: 'Panah biru menunjukkan gaya dorong F, panah oranye menunjukkan gaya gesek f. Panjang panah sebanding dengan besar gaya.',
                accent: 'var(--accent)',
              },
              {
                icon: TrendingUp,
                title: 'Grafik v–t',
                text: 'Kemiringan grafik adalah percepatan. Garis menanjak berarti dipercepat; garis menurun berarti diperlambat oleh gesekan.',
                accent: 'var(--accent-2)',
              },
              {
                icon: Activity,
                title: 'Angka percepatan',
                text: 'Nilai a dihitung dari resultan gaya dibagi massa. Jika balok diam dan gaya belum melampaui gesek statis, a = 0.',
                accent: 'var(--force)',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index + 1}>
                  <div className="card h-full p-5">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)]"
                      style={{
                        background: `color-mix(in srgb, ${item.accent} 9%, transparent)`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="h-card mt-4 text-[14px] text-[var(--text)]">{item.title}</h3>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-tight pb-16">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="card h-full p-6 md:p-7">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-[var(--warning)]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Ide eksperimen
                  </span>
                </div>
                <div className="mt-4 grid gap-2.5">
                  {[
                    {
                      title: 'Hilangkan gesekan',
                      text: 'Set μ = 0 dan beri gaya tetap. Amati bahwa percepatan tetap dan grafik v–t berupa garis lurus.',
                    },
                    {
                      title: 'Tambah beban, jaga gaya',
                      text: 'Naikkan massa tanpa mengubah gaya. Bandingkan percepatan sebelum dan sesudahnya.',
                    },
                    {
                      title: 'Cari ambang gerak',
                      text: 'Mulai dari gaya 0, lalu naikkan perlahan. Temukan gaya terkecil yang membuat balok mulai bergerak.',
                    },
                    {
                      title: 'Lepas gaya saat bergerak',
                      text: 'Jalankan simulasi, lalu turunkan F menjadi 0. Gaya gesek akan memperlambat balok hingga berhenti.',
                    },
                  ].map((idea, index) => (
                    <div
                      key={idea.title}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_25%,transparent)] px-3.5 py-3"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] font-[var(--font-mono)] text-[9px] font-semibold text-[var(--accent)]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[11.5px] font-semibold text-[var(--text)]">{idea.title}</p>
                        <p className="mt-0.5 text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                          {idea.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="flex h-full flex-col gap-4">
                <div className="card relative flex-1 overflow-hidden p-6">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_68%)] blur-2xl" />
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
                    <Play className="h-4 w-4" />
                  </span>
                  <h3 className="h-card mt-4 text-[16px] text-[var(--text)]">
                    Sudah menemukan pola?
                  </h3>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                    Tuliskan kesimpulanmu, lalu uji dengan kuis Hukum II Newton. Setiap jawaban
                    dilengkapi pembahasan agar kamu tahu bagian mana yang perlu diperkuat.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link to="/kuis" className="btn btn-primary btn-sm">
                      Kerjakan kuis
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link to="/materi/hukum-ii-newton" className="btn btn-secondary btn-sm">
                      <BookOpen className="h-3.5 w-3.5" />
                      Teori
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_25%,transparent)] p-5">
                  <div className="flex items-center gap-2">
                    <Info className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Catatan model
                    </p>
                  </div>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                    Simulasi memakai satu nilai μ untuk gesek statis dan kinetis, mengabaikan
                    hambatan udara, serta menganggap lantai horizontal. Nilai g = 9,8 m/s². Model ini
                    cukup untuk memahami hubungan resultan gaya, massa, dan percepatan.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
