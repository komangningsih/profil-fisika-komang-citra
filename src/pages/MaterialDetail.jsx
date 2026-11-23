import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  FlaskConical,
  ListChecks,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { profile } from '../config'
import { useContent } from '../lib/content'
import { formatDate, slugify } from '../lib/utils'
import Markdown from '../components/Markdown'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import MaterialCard from '../components/MaterialCard'
import ForceCalculator from '../components/ForceCalculator'
import ActionReactionDemo from '../components/ActionReactionDemo'

function extractHeadings(markdown = '') {
  const headings = []
  const regex = /^##\s+(.+)$/gm
  let match = regex.exec(markdown)
  while (match) {
    const text = match[1]
      .replace(/[*_`]/g, '')
      .replace(/\s+#+\s*$/, '')
      .trim()
    headings.push({ text, id: slugify(text) })
    match = regex.exec(markdown)
  }
  return headings
}

export default function MaterialDetail() {
  const { slug } = useParams()
  const { materials, quizzes, getMaterialBySlug } = useContent()
  const material = getMaterialBySlug(slug)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('')
  const articleRef = useRef(null)

  const headings = useMemo(() => extractHeadings(material?.content_markdown || ''), [material])

  const ordered = useMemo(
    () => [...materials].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    [materials],
  )
  const currentIndex = ordered.findIndex((item) => item.id === material?.id)
  const previous = currentIndex > 0 ? ordered[currentIndex - 1] : null
  const next = currentIndex >= 0 && currentIndex < ordered.length - 1 ? ordered[currentIndex + 1] : null
  const related = ordered.filter((item) => item.id !== material?.id).slice(0, 3)
  const relatedQuizzes = material ? quizzes.filter((quiz) => quiz.material_id === material.id) : []

  useEffect(() => {
    if (!material) return undefined
    const onScroll = () => {
      const article = articleRef.current
      if (!article) return
      const top = window.scrollY + article.getBoundingClientRect().top
      const height = article.offsetHeight
      const visible = window.scrollY + window.innerHeight * 0.35 - top
      const percent = Math.min(100, Math.max(0, (visible / Math.max(1, height)) * 100))
      setProgress(percent)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [material])

  useEffect(() => {
    if (!material || headings.length === 0) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-90px 0px -65% 0px', threshold: [0, 1] },
    )
    headings.forEach((heading) => {
      const element = document.getElementById(heading.id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [material, headings])

  if (!material) {
    return (
      <div className="shell py-24">
        <div className="card mx-auto max-w-lg px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
            <BookOpen className="h-6 w-6" />
          </span>
          <h1 className="h-card mt-4 text-xl text-[var(--text)]">Materi tidak ditemukan.</h1>
          <p className="mt-2 text-[12px] text-[var(--text-muted)]">
            Materi yang kamu cari mungkin sudah dipindahkan atau diubah judulnya.
          </p>
          <Link to="/materi" className="btn btn-primary btn-sm mt-6">
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke daftar materi
          </Link>
        </div>
      </div>
    )
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const isSecondLaw = material.simulation_type === 'newton-second' || material.slug === 'hukum-ii-newton'
  const isThirdLaw =
    material.simulation_type === 'action-reaction' || material.slug === 'hukum-iii-newton'
  const hasInteractive = isSecondLaw || isThirdLaw

  return (
    <>
      <div className="read-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <section className="shell pb-12 pt-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-[10px] text-[var(--text-muted)]" aria-label="Breadcrumb">
          <Link to="/materi" className="transition hover:text-[var(--accent)]">
            Materi
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span>{material.category || 'Fisika'}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="max-w-[220px] truncate text-[var(--text-soft)]">{material.title}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_288px]">
          <div className="min-w-0">
            <header>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">{material.category || 'Mekanika'}</span>
                {material.simulation_type && (
                  <span className="chip chip-force">
                    <FlaskConical className="h-3 w-3" />
                    Lab interaktif
                  </span>
                )}
              </div>
              <h1 className="h-display mt-4 text-[clamp(2rem,4.3vw,3rem)] text-[var(--text)]">
                {material.title}
              </h1>
              <p className="lede mt-3 max-w-3xl text-[14px]">{material.excerpt}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4 text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-2 text-[var(--text-soft)]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-[var(--font-display)] text-[8px] font-bold text-[var(--accent)]">
                    KCN
                  </span>
                  {profile.fullName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3" />
                  Diperbarui {formatDate(material.updated_at || material.created_at)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {material.read_minutes || 5} menit baca
                </span>
                {relatedQuizzes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('kuis-materi')}
                    className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
                  >
                    <ListChecks className="h-3 w-3" />
                    {relatedQuizzes.length} kuis tersedia
                  </button>
                )}
              </div>
            </header>

            <article ref={articleRef} className="card mt-6 p-5 sm:p-7 md:p-9">
              <Markdown>{material.content_markdown}</Markdown>

              <div className="mt-9 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--success)_10%,transparent)] text-[var(--success)]">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-[var(--text)]">
                      Selesai membaca?
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)]">
                      Lanjutkan ke lab atau uji pemahaman lewat kuis.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hasInteractive && (
                    <button
                      type="button"
                      onClick={() => scrollToSection('interaktif')}
                      className="btn btn-secondary btn-sm"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Coba interaktif
                    </button>
                  )}
                  {material.simulation_type && (
                    <Link to="/simulasi" className="btn btn-primary btn-sm">
                      <FlaskConical className="h-3.5 w-3.5" />
                      Buka lab virtual
                    </Link>
                  )}
                </div>
              </div>
            </article>

            {hasInteractive && (
              <section id="interaktif" className="mt-8 scroll-mt-24">
                <Reveal>
                  <span className="eyebrow">Alat peraga interaktif</span>
                  <h2 className="h-section mt-2 text-[var(--text)]">
                    {isSecondLaw ? 'Coba hitung, lalu lihat geraknya.' : 'Lihat pasangan gaya bekerja.'}
                  </h2>
                  <p className="lede mt-2 max-w-2xl text-[13px]">
                    {isSecondLaw
                      ? 'Gunakan kalkulator untuk memeriksa perhitunganmu, lalu bandingkan dengan simulasi balok yang dipengaruhi gaya gesek.'
                      : 'Geser besar gaya dan dorong dinding. Perhatikan bahwa kedua gaya selalu sama besar, berlawanan arah, dan bekerja pada benda berbeda.'}
                  </p>
                </Reveal>
                <div className="mt-5">
                  {isSecondLaw ? <ForceCalculator /> : <ActionReactionDemo />}
                </div>
              </section>
            )}

            {relatedQuizzes.length > 0 && (
              <section id="kuis-materi" className="mt-8 scroll-mt-24">
                <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
                      <ListChecks className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="h-card text-[15px] text-[var(--text)]">
                        Uji pemahamanmu tentang materi ini
                      </h2>
                      <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                        {relatedQuizzes.length} kuis · penilaian otomatis dan pembahasan
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {relatedQuizzes.map((quiz) => (
                      <Link key={quiz.id} to={`/kuis/${quiz.id}`} className="btn btn-primary btn-sm">
                        {quiz.title}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {previous ? (
                <Link
                  to={`/materi/${previous.slug}`}
                  className="card card-hover group flex items-center gap-3 p-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition group-hover:text-[var(--accent)]">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Sebelumnya
                    </span>
                    <span className="block truncate text-[12px] font-medium text-[var(--text)]">
                      {previous.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  to={`/materi/${next.slug}`}
                  className="card card-hover group flex items-center justify-end gap-3 p-4 text-right"
                >
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Selanjutnya
                    </span>
                    <span className="block truncate text-[12px] font-medium text-[var(--text)]">
                      {next.title}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition group-hover:text-[var(--accent)]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ) : (
                <Link to="/kuis" className="card card-hover flex items-center justify-end gap-3 p-4 text-right">
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Materi terakhir
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text)]">
                      Lanjut ke kuis
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--border)] text-[var(--accent)]">
                    <ListChecks className="h-4 w-4" />
                  </span>
                </Link>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {headings.length > 0 && (
                <div className="card p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Daftar isi
                  </p>
                  <nav className="mt-3 grid gap-0.5">
                    {headings.map((heading) => (
                      <button
                        key={heading.id}
                        type="button"
                        onClick={() => scrollToSection(heading.id)}
                        className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] leading-snug transition ${
                          activeId === heading.id
                            ? 'bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] font-medium text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]'
                        }`}
                      >
                        {heading.text}
                      </button>
                    ))}
                  </nav>
                </div>
              )}

              <div className="card relative overflow-hidden p-5">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_68%)] blur-xl" />
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
                  <FlaskConical className="h-4 w-4" />
                </span>
                <h3 className="h-card mt-3 text-[13px] text-[var(--text)]">Laboratorium virtual</h3>
                <p className="mt-1 text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                  Ubah massa, gaya, dan gesekan. Amati vektor gaya serta grafik v–t secara real-time.
                </p>
                <Link to="/simulasi" className="btn btn-primary btn-sm mt-4 w-full">
                  Buka simulasi
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {relatedQuizzes.length > 0 && (
                <div className="card p-5">
                  <div className="flex items-center gap-2">
                    <ListChecks className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Kuis materi ini
                    </h3>
                  </div>
                  <div className="mt-3 grid gap-2">
                    {relatedQuizzes.map((quiz) => (
                      <Link
                        key={quiz.id}
                        to={`/kuis/${quiz.id}`}
                        className="group flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-2.5 py-2 text-[10.5px] font-medium text-[var(--text-soft)] transition hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:text-[var(--accent)]"
                      >
                        {quiz.title}
                        <ArrowRight className="h-3 w-3 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3 text-[10px] leading-relaxed text-[var(--text-muted)]">
                <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>
                  Materi disusun oleh{' '}
                  <Link to="/profil" className="font-medium text-[var(--text)] hover:text-[var(--accent)]">
                    {profile.fullName}
                  </Link>
                  . Punya pertanyaan? Kirim lewat halaman profil.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-tight border-t border-[var(--border)]">
          <div className="shell">
            <Reveal>
              <SectionHeading
                eyebrow="Lanjut belajar"
                title="Materi lain yang terhubung."
                action={
                  <Link to="/materi" className="btn btn-secondary btn-sm">
                    Semua materi
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                }
              />
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Reveal key={item.id}>
                  <MaterialCard
                    material={item}
                    index={ordered.findIndex((entry) => entry.id === item.id)}
                    quizCount={quizzes.filter((quiz) => quiz.material_id === item.id).length}
                    className="h-full"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
