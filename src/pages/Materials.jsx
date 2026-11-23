import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, FlaskConical, ListChecks, Search, SearchX, X } from 'lucide-react'
import { useContent } from '../lib/content'
import Reveal from '../components/Reveal'
import MaterialCard from '../components/MaterialCard'
import { cn } from '../lib/utils'

export default function Materials() {
  const { materials, quizzes } = useContent()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')

  const sorted = useMemo(
    () => [...materials].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    [materials],
  )

  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(sorted.map((material) => material.category).filter(Boolean)))],
    [sorted],
  )

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return sorted.filter((material) => {
      const matchCategory = category === 'Semua' || material.category === category
      const matchSearch =
        !search ||
        material.title.toLowerCase().includes(search) ||
        (material.excerpt || '').toLowerCase().includes(search) ||
        (material.content_markdown || '').toLowerCase().includes(search)
      return matchCategory && matchSearch
    })
  }, [sorted, query, category])

  const simulationCount = sorted.filter((material) => material.simulation_type).length
  const quizCount = quizzes.length

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-10 pt-12 md:pb-12 md:pt-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <Reveal>
              <span className="eyebrow">Materi fisika</span>
              <h1 className="h-display mt-4 max-w-2xl text-[clamp(2.3rem,5vw,3.6rem)] text-[var(--text)]">
                Mulai dari hukum yang
                <br />
                <span className="text-gradient">menggerakkan segalanya.</span>
              </h1>
              <p className="lede mt-4 max-w-2xl text-[14px]">
                Tiga modul Hukum Newton yang saling terhubung. Baca konsepnya, lihat contohnya, lalu
                uji pemahamanmu lewat lab virtual dan kuis.
              </p>
            </Reveal>

            <Reveal delay={1}>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { icon: BookOpen, value: sorted.length, label: 'Modul' },
                  { icon: FlaskConical, value: simulationCount, label: 'Lab' },
                  { icon: ListChecks, value: quizCount, label: 'Kuis' },
                ].map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.label}
                      className="min-w-[84px] rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] px-4 py-3 text-center backdrop-blur"
                    >
                      <Icon className="mx-auto h-4 w-4 text-[var(--accent)]" />
                      <p className="mt-2 font-[var(--font-display)] text-xl font-bold leading-none text-[var(--text)]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-16 md:pb-20">
        <Reveal>
          <div className="card flex flex-col gap-3 p-3.5 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                className="field pl-10 pr-10"
                placeholder="Cari materi, konsep, atau rumus…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Cari materi"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  aria-label="Hapus pencarian"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-[10px] font-medium transition',
                    category === item
                      ? 'border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]',
                  )}
                >
                  {item}
                </button>
              ))}
              <span className="ml-1 hidden font-[var(--font-mono)] text-[10px] text-[var(--text-muted)] sm:inline">
                {filtered.length} hasil
              </span>
            </div>
          </div>
        </Reveal>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((material) => (
              <Reveal key={material.id}>
                <MaterialCard
                  material={material}
                  index={sorted.findIndex((item) => item.id === material.id)}
                  quizCount={quizzes.filter((quiz) => quiz.material_id === material.id).length}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="card mt-6 flex flex-col items-center px-6 py-14 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
              <SearchX className="h-6 w-6" />
            </span>
            <h2 className="h-card mt-4 text-lg text-[var(--text)]">Belum ada materi yang cocok.</h2>
            <p className="mt-1 max-w-sm text-[12px] text-[var(--text-muted)]">
              Coba kata kunci lain atau kembalikan filter ke semua kategori.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm mt-5"
              onClick={() => {
                setQuery('')
                setCategory('Semua')
              }}
            >
              Reset pencarian
            </button>
          </div>
        )}

        <Reveal>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_25%,transparent)] px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text)]">Urutan yang disarankan:</span> Hukum
              I → Hukum II → Hukum III. Setiap hukum membangun pemahaman untuk hukum berikutnya.
            </p>
            <Link to="/simulasi" className="btn btn-primary btn-sm shrink-0">
              <FlaskConical className="h-3.5 w-3.5" />
              Langsung ke lab
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
