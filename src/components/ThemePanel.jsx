import { Check, Moon, Palette, RotateCcw, Sun } from 'lucide-react'
import { useTheme } from '../lib/theme'
import { cn } from '../lib/utils'

const modes = [
  { id: 'dark', label: 'Gelap', icon: Moon },
  { id: 'light', label: 'Terang', icon: Sun },
]

const backgrounds = [
  {
    id: 'cosmic',
    label: 'Cosmic Space',
    hint: 'Nebula & bintang',
    swatch: 'swatch-cosmic',
  },
  {
    id: 'lab',
    label: 'Minimalist Lab',
    hint: 'Grid & blueprint',
    swatch: 'swatch-lab',
  },
  {
    id: 'aurora',
    label: 'Gradient Blue',
    hint: 'Cahaya aurora',
    swatch: 'swatch-aurora',
  },
]

export default function ThemePanel() {
  const { mode, background, setMode, setBackground, resetTheme } = useTheme()

  return (
    <div>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-[var(--accent)]" />
            <h3 className="font-[var(--font-display)] text-sm font-semibold text-[var(--text)]">
              Tampilan
            </h3>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
            Sesuaikan suasana belajarmu.
          </p>
        </div>
        <button
          type="button"
          onClick={resetTheme}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="theme-segment" role="group" aria-label="Mode warna">
        {modes.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={cn(mode === item.id && 'active')}
              aria-pressed={mode === item.id}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="mt-5">
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Latar tema
        </p>
        <div className="grid grid-cols-3 gap-2">
          {backgrounds.map((item) => {
            const active = background === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setBackground(item.id)}
                className="group text-left"
                aria-pressed={active}
                title={item.hint}
              >
                <span className={cn('theme-swatch', item.swatch, active && 'active')}>
                  <span className="rounded-md bg-black/40 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-white/90 backdrop-blur-sm">
                    {item.label.split(' ')[0]}
                  </span>
                  {active && (
                    <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[var(--accent)] text-[#04121b]">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    'mt-1.5 block text-[10px] font-medium leading-tight transition',
                    active ? 'text-[var(--accent)]' : 'text-[var(--text-soft)] group-hover:text-[var(--text)]',
                  )}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-4 border-t border-[var(--border)] pt-3 text-[10px] leading-relaxed text-[var(--text-muted)]">
        Preferensi disimpan otomatis di browser ini. Tidak perlu mengatur ulang setiap berkunjung.
      </p>
    </div>
  )
}
