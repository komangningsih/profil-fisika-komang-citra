import { Atom } from 'lucide-react'
import { cn } from '../lib/utils'

export function AtomMark({ className }) {
  return (
    <span
      className={cn(
        'relative grid place-items-center rounded-[13px] border border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]',
        'h-10 w-10',
        className,
      )}
    >
      <Atom className="h-5 w-5" strokeWidth={1.8} />
      <span className="absolute inset-0 rounded-[13px] ring-1 ring-inset ring-white/5" />
    </span>
  )
}

export default function Logo({ compact = false, className }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <AtomMark />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-[var(--font-display)] text-[15px] font-semibold tracking-tight text-[var(--text)]">
            Fisika<span className="text-[var(--accent)]">.</span>
            <span className="ml-1 font-normal text-[var(--text-soft)]">by Citra</span>
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Learning Portal
          </span>
        </span>
      )}
    </span>
  )
}
