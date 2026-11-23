import { Activity, Pause, RotateCcw, Wind, Zap } from 'lucide-react'

export default function SimulationTeaser() {
  return (
    <div className="card relative overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--danger)] opacity-70" />
            <span className="h-2 w-2 rounded-full bg-[var(--warning)] opacity-70" />
            <span className="h-2 w-2 rounded-full bg-[var(--success)] opacity-70" />
          </span>
          <span className="ml-2 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            lab / hukum-ii-newton
          </span>
        </div>
        <span className="chip chip-accent text-[9px]">60 FPS</span>
      </div>

      <div className="relative h-[290px] overflow-hidden bg-[radial-gradient(ellipse_at_20%_0%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_60%),var(--bg-deep)] sm:h-[320px]">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[28%] border-t border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.35))]">
          <div className="absolute inset-x-0 top-1/3 h-px bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]" />
        </div>

        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="sim-badge">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)] animate-pulse-dot" />
            simulasi aktif
          </span>
        </div>

        <div className="absolute right-3.5 top-3.5 rounded-lg border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-deep)_55%,transparent)] px-2.5 py-1.5 font-[var(--font-mono)] text-[9px] text-[var(--text-soft)] backdrop-blur">
          μ = 0,20
        </div>

        <div className="absolute bottom-[28%] left-[18%] w-[128px] sm:w-[150px]">
          <div className="mb-2 text-center font-[var(--font-mono)] text-[10px] font-semibold text-[var(--accent)]">
            F = 30 N
          </div>
          <div className="relative h-[3px] rounded-full bg-[var(--accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_55%,transparent)]">
            <span className="absolute -right-0.5 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-l-[9px] border-y-transparent border-l-[var(--accent)]" />
            <span className="absolute -inset-y-2 left-0 w-full animate-[arrow-slide_2.8s_ease-in-out_infinite] rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] blur-md" />
          </div>
          <div className="mt-8 text-center font-[var(--font-mono)] text-[10px] font-semibold text-[var(--force)]">
            f = 9,8 N
          </div>
          <div className="-mt-[18px] h-[3px] w-[64px] rounded-full bg-[var(--force)] shadow-[0_0_14px_color-mix(in_srgb,var(--force)_45%,transparent)]">
            <span className="absolute h-0 w-0 border-y-[5px] border-r-[9px] border-y-transparent border-r-[var(--force)]" />
          </div>
        </div>

        <div className="absolute bottom-[28%] left-[42%] z-10">
          <div className="relative h-[74px] w-[86px] rounded-xl border border-[color-mix(in_srgb,var(--accent)_55%,transparent)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--accent)_30%,var(--surface-solid)),color-mix(in_srgb,var(--accent-2)_18%,var(--surface-solid)))] shadow-[0_18px_45px_-18px_color-mix(in_srgb,var(--accent)_65%,transparent)] sm:h-[84px] sm:w-[98px]">
            <div className="absolute inset-x-3 top-2 h-px bg-white/25" />
            <div className="grid h-full place-content-center text-center">
              <span className="font-[var(--font-mono)] text-[13px] font-semibold text-[var(--text)]">5 kg</span>
              <span className="mt-0.5 text-[7px] uppercase tracking-[0.18em] text-[var(--text-muted)]">balok</span>
            </div>
          </div>
          <div className="mx-auto mt-1.5 h-2 w-[70%] rounded-[50%] bg-black/35 blur-[3px]" />
        </div>

        <div className="absolute bottom-4 right-4 w-[152px] rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-deep)_72%,transparent)] p-2.5 backdrop-blur-md sm:w-[176px]">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] uppercase tracking-[0.12em] text-[var(--text-muted)]">v–t</span>
            <span className="font-[var(--font-mono)] text-[8px] text-[var(--accent)]">a = 4,04</span>
          </div>
          <svg viewBox="0 0 140 48" className="h-12 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="teaserChart" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--accent)" stopOpacity="0.25" />
                <stop offset="1" stopColor="var(--accent)" />
              </linearGradient>
              <linearGradient id="teaserFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[10, 24, 38].map((y) => (
              <line key={y} x1="0" x2="140" y1={y} y2={y} stroke="var(--border)" strokeWidth="0.7" />
            ))}
            <path
              d="M0 44 L22 40 L42 32 L62 25 L82 18 L102 12 L122 7 L140 4 L140 48 L0 48 Z"
              fill="url(#teaserFill)"
            />
            <path
              d="M0 44 L22 40 L42 32 L62 25 L82 18 L102 12 L122 7 L140 4"
              fill="none"
              stroke="url(#teaserChart)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="140" cy="4" r="2.5" fill="var(--accent)" />
          </svg>
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[#04121b]">
            <Pause className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface-solid)_65%,transparent)] text-[var(--text-muted)]">
            <RotateCcw className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className="grid gap-2 border-t border-[var(--border)] p-3 sm:grid-cols-3">
        {[
          { icon: Activity, label: 'Percepatan', value: '4,04 m/s²', color: 'var(--accent-2)' },
          { icon: Wind, label: 'Gesekan', value: '9,8 N', color: 'var(--force)' },
          { icon: Zap, label: 'Resultan', value: '20,2 N', color: 'var(--warning)' },
        ].map((metric) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.label}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_35%,transparent)] px-3 py-2"
            >
              <Icon className="h-3.5 w-3.5" style={{ color: metric.color }} />
              <div>
                <p className="text-[8px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {metric.label}
                </p>
                <p className="font-[var(--font-mono)] text-[11px] font-semibold text-[var(--text)]">
                  {metric.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
