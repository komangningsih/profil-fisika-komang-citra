import { useEffect, useRef, useState } from 'react'
import { ArrowLeftRight, Hand, UserRound } from 'lucide-react'
import Formula from './Formula'
import { cn, formatNumber } from '../lib/utils'

export default function ActionReactionDemo() {
  const [force, setForce] = useState(60)
  const [pushing, setPushing] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const push = () => {
    setPushing(false)
    window.clearTimeout(timer.current)
    window.requestAnimationFrame(() => setPushing(true))
    timer.current = window.setTimeout(() => setPushing(false), 900)
  }

  const arrowWidth = `${15 + ((force - 10) / 90) * 23}%`

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] text-[var(--accent)]">
            <ArrowLeftRight className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-[var(--font-display)] text-sm font-semibold text-[var(--text)]">
              Simulasi Aksi — Reaksi
            </h3>
            <p className="text-[10px] text-[var(--text-muted)]">
              Dua gaya, dua benda, satu pasangan
            </p>
          </div>
        </div>
        <Formula tex={String.raw`\vec{F}_{\text{aksi}} = -\,\vec{F}_{\text{reaksi}}`} />
      </div>

      <div className="p-5">
        <div className="relative h-[250px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_6%,transparent),transparent_55%),var(--bg-deep)] sm:h-[280px]">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-10 border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_55%,transparent)]" />

          <div
            className="absolute bottom-10 left-[11%] z-10 flex flex-col items-center transition-transform duration-300 ease-out"
            style={{ transform: pushing ? 'translateX(-6px)' : 'translateX(0)' }}
          >
            <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Kamu
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,var(--bg-deep))] text-[var(--accent)] shadow-[0_0_30px_-8px_color-mix(in_srgb,var(--accent)_55%,transparent)]">
              <UserRound className="h-7 w-7" />
            </span>
          </div>

          <div
            className="absolute bottom-10 right-[11%] z-10 flex flex-col items-center transition-transform duration-300"
            style={{ transform: pushing ? 'translateX(2px)' : 'translateX(0)' }}
          >
            <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Dinding
            </span>
            <div className="grid h-16 w-14 grid-cols-2 gap-0.5 rounded-sm border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface-solid)_78%,#000_22%)] p-1 shadow-lg">
              {Array.from({ length: 8 }).map((_, index) => (
                <span
                  key={index}
                  className="rounded-[2px] border border-[var(--border)] bg-[color-mix(in_srgb,var(--text-muted)_16%,transparent)]"
                />
              ))}
            </div>
          </div>

          <div
            className="absolute top-[35%] left-[27%] z-20"
            style={{ width: arrowWidth }}
          >
            <div className="mb-1.5 whitespace-nowrap text-center font-[var(--font-mono)] text-[10px] font-semibold text-[var(--accent)]">
              F aksi = {formatNumber(force, 0)} N
            </div>
            <div
              className={cn(
                'relative h-[3px] rounded-full bg-[var(--accent)] shadow-[0_0_12px_color-mix(in_srgb,var(--accent)_55%,transparent)]',
                pushing && 'animate-[arrow-slide_0.55s_ease-in-out_2]',
              )}
            >
              <span className="absolute -right-0.5 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-l-[9px] border-y-transparent border-l-[var(--accent)]" />
            </div>
            <p className="mt-1.5 text-center text-[9px] text-[var(--text-muted)]">bekerja pada dinding</p>
          </div>

          <div
            className="absolute top-[57%] right-[27%] z-20"
            style={{ width: arrowWidth }}
          >
            <div className="mb-1.5 whitespace-nowrap text-center font-[var(--font-mono)] text-[10px] font-semibold text-[var(--force)]">
              F reaksi = {formatNumber(force, 0)} N
            </div>
            <div
              className={cn(
                'relative h-[3px] rounded-full bg-[var(--force)] shadow-[0_0_12px_color-mix(in_srgb,var(--force)_45%,transparent)]',
                pushing && 'animate-[arrow-slide_0.55s_ease-in-out_2_reverse]',
              )}
            >
              <span className="absolute -left-0.5 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-r-[9px] border-y-transparent border-r-[var(--force)]" />
            </div>
            <p className="mt-1.5 text-center text-[9px] text-[var(--text-muted)]">bekerja pada kamu</p>
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-deep)_72%,transparent)] px-2.5 py-1 font-[var(--font-mono)] text-[9px] text-[var(--text-muted)] backdrop-blur">
            <Hand className="h-3 w-3 text-[var(--accent)]" />
            sama besar · berlawanan arah
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <div className="slider-head">
              <label htmlFor="reaction-force" className="text-[12px] font-medium text-[var(--text)]">
                Besar gaya dorong
              </label>
              <span className="slider-value">{formatNumber(force, 0)} N</span>
            </div>
            <input
              id="reaction-force"
              type="range"
              className="range"
              min="10"
              max="100"
              step="5"
              value={force}
              onChange={(event) => setForce(Number(event.target.value))}
              style={{ '--fill': `${((force - 10) / 90) * 100}%` }}
            />
            <p className="mt-2 text-[10px] text-[var(--text-muted)]">
              Ubah gaya dan perhatikan kedua panah selalu sama panjang.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm h-fit" onClick={push}>
            <Hand className="h-4 w-4" />
            Dorong dinding
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[color-mix(in_srgb,var(--accent)_20%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] px-3.5 py-3 text-[11px] leading-relaxed text-[var(--text-soft)]">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--accent)] font-[var(--font-mono)] text-[10px] font-bold text-[#04121b]">
            !
          </span>
          <span>
            Kedua gaya sama besar dan berlawanan arah, tetapi <strong className="text-[var(--text)]">tidak saling meniadakan</strong> karena bekerja pada dua benda berbeda. Gaya reaksi dari dindinglah yang mendorongmu menjauh.
          </span>
        </div>
      </div>
    </div>
  )
}
