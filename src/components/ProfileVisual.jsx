import { Atom, GraduationCap, Sparkles } from 'lucide-react'
import { profile } from '../config'

export function PortraitArt({ animate = true }) {
  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={`Foto ${profile.fullName}`}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-[13%] rounded-full border border-[color-mix(in_srgb,var(--accent)_16%,transparent)]" />
      <div
        className={`absolute inset-[23%] rounded-full border border-dashed border-[color-mix(in_srgb,var(--accent)_25%,transparent)] ${
          animate ? 'animate-spin-slow' : ''
        }`}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]" />
        <span className="absolute bottom-[12%] left-[8%] h-1.5 w-1.5 rounded-full bg-[var(--accent-2)] shadow-[0_0_12px_var(--accent-2)]" />
      </div>
      <Atom
        className="absolute h-[64%] w-[64%] text-[var(--accent)] opacity-[0.07]"
        strokeWidth={0.7}
      />
      <div className="relative z-10 text-center">
        <div className="hero-monogram">KCN</div>
        <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)]">
          <span className="h-px w-4 bg-[var(--accent)] opacity-60" />
          Physics Educator
          <span className="h-px w-4 bg-[var(--accent)] opacity-60" />
        </div>
      </div>
    </div>
  )
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] px-4 pb-14 pt-8 sm:px-8" aria-hidden="true">
      <div className="absolute inset-x-10 top-12 bottom-16 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_68%)] blur-3xl" />

      <div className="relative mx-auto flex w-full items-center justify-center">
        <div className="absolute h-[118%] w-[118%] rounded-full border border-[color-mix(in_srgb,var(--accent)_10%,transparent)]" />
        <div className="hero-portrait">
          <div className="hero-orbit" />
          <div className="hero-orbit" style={{ animationDirection: 'reverse', animationDuration: '34s' }}>
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--accent-3)] shadow-[0_0_14px_var(--accent-3)]" />
          </div>
          <PortraitArt />
        </div>
      </div>

      <div className="hero-formula left-0 top-[5%] animate-float sm:left-1">
        <span className="text-[var(--accent)]">Σ</span>F = m · a
      </div>

      <div className="hero-formula right-0 top-[48%] animate-float-soft sm:right-1">
        <span className="text-[var(--accent-2)]">v</span> = v₀ + at
      </div>

      <div className="hero-formula bottom-[18%] left-0 hidden animate-float-soft items-center gap-1.5 sm:flex">
        <Sparkles className="h-3.5 w-3.5 text-[var(--force)]" />
        60 FPS simulations
      </div>

      <div className="absolute -bottom-1 left-1/2 z-20 w-[86%] -translate-x-1/2">
        <div className="glass flex items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.65)]">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-[var(--font-display)] text-[12.5px] font-semibold text-[var(--text)]">
              {profile.fullName}
            </p>
            <p className="truncate text-[10px] text-[var(--text-muted)]">
              {profile.role} · {profile.location}
            </p>
          </div>
          <span className="ml-auto flex h-2 w-2 shrink-0 rounded-full bg-[var(--success)] animate-pulse-dot" />
        </div>
      </div>
    </div>
  )
}
