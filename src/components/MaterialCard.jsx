import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, FlaskConical, ListChecks } from 'lucide-react'
import { cn } from '../lib/utils'

const accents = [
  'from-[color-mix(in_srgb,var(--accent)_18%,transparent)]',
  'from-[color-mix(in_srgb,var(--accent-2)_16%,transparent)]',
  'from-[color-mix(in_srgb,var(--force)_14%,transparent)]',
]

export default function MaterialCard({ material, index = 0, quizCount = 0, className }) {
  return (
    <Link
      to={`/materi/${material.slug}`}
      className={cn('card card-hover group relative flex flex-col overflow-hidden p-6', className)}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b to-transparent opacity-70',
          accents[index % accents.length],
        )}
      />
      <div className="pointer-events-none absolute -right-2 -top-5 select-none font-[var(--font-display)] text-[4.5rem] font-bold leading-none text-[var(--text)] opacity-[0.045]">
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="relative flex items-center justify-between gap-3">
        <span className="chip chip-accent">{material.category || 'Fisika'}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_55%,transparent)] text-[var(--text-muted)] transition group-hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] group-hover:text-[var(--accent)]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <h3 className="h-card relative mt-5 text-[17px] text-[var(--text)] transition group-hover:text-[var(--accent)]">
        {material.title}
      </h3>
      <p className="relative mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
        {material.excerpt}
      </p>

      <div className="relative mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--border)] pt-4 text-[10px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {material.read_minutes || 5} menit baca
        </span>
        {material.simulation_type && (
          <span className="inline-flex items-center gap-1 text-[var(--accent)]">
            <FlaskConical className="h-3 w-3" />
            Lab tersedia
          </span>
        )}
        {quizCount > 0 && (
          <span className="inline-flex items-center gap-1">
            <ListChecks className="h-3 w-3" />
            {quizCount} kuis
          </span>
        )}
      </div>
    </Link>
  )
}
