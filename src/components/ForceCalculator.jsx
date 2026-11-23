import { useMemo, useState } from 'react'
import { ArrowRight, Calculator, RotateCcw, Sigma } from 'lucide-react'
import { Link } from 'react-router-dom'
import Formula from './Formula'
import { cn, formatNumber } from '../lib/utils'

const targets = [
  { id: 'force', label: 'Cari F', formula: String.raw`F = m \cdot a`, unit: 'N', name: 'Gaya' },
  { id: 'mass', label: 'Cari m', formula: String.raw`m = \frac{F}{a}`, unit: 'kg', name: 'Massa' },
  { id: 'accel', label: 'Cari a', formula: String.raw`a = \frac{F}{m}`, unit: 'm/s²', name: 'Percepatan' },
]

export default function ForceCalculator() {
  const [target, setTarget] = useState('force')
  const [mass, setMass] = useState('4')
  const [force, setForce] = useState('12')
  const [accel, setAccel] = useState('3')

  const active = targets.find((item) => item.id === target)

  const result = useMemo(() => {
    const m = Number(mass)
    const f = Number(force)
    const a = Number(accel)

    if (target === 'force') {
      if (!Number.isFinite(m) || !Number.isFinite(a) || m <= 0 || a < 0) {
        return { value: null, error: 'Massa harus > 0 dan percepatan tidak boleh negatif.' }
      }
      return { value: m * a, substitution: `F = ${formatNumber(m, 2)} × ${formatNumber(a, 2)}` }
    }
    if (target === 'mass') {
      if (!Number.isFinite(f) || !Number.isFinite(a) || f < 0 || a <= 0) {
        return { value: null, error: 'Percepatan harus > 0 agar massa dapat dihitung.' }
      }
      return { value: f / a, substitution: `m = ${formatNumber(f, 2)} ÷ ${formatNumber(a, 2)}` }
    }
    if (!Number.isFinite(f) || !Number.isFinite(m) || f < 0 || m <= 0) {
      return { value: null, error: 'Massa harus > 0 agar percepatan dapat dihitung.' }
    }
    return { value: f / m, substitution: `a = ${formatNumber(f, 2)} ÷ ${formatNumber(m, 2)}` }
  }, [target, mass, force, accel])

  const reset = () => {
    setMass('4')
    setForce('12')
    setAccel('3')
  }

  const fields =
    target === 'force'
      ? [
          { label: 'Massa (m)', value: mass, set: setMass, unit: 'kg', min: 0.1, step: 0.1 },
          { label: 'Percepatan (a)', value: accel, set: setAccel, unit: 'm/s²', min: 0, step: 0.1 },
        ]
      : target === 'mass'
        ? [
            { label: 'Gaya (F)', value: force, set: setForce, unit: 'N', min: 0, step: 1 },
            { label: 'Percepatan (a)', value: accel, set: setAccel, unit: 'm/s²', min: 0.1, step: 0.1 },
          ]
        : [
            { label: 'Gaya (F)', value: force, set: setForce, unit: 'N', min: 0, step: 1 },
            { label: 'Massa (m)', value: mass, set: setMass, unit: 'kg', min: 0.1, step: 0.1 },
          ]

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] text-[var(--accent)]">
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-[var(--font-display)] text-sm font-semibold text-[var(--text)]">
              Kalkulator F = m · a
            </h3>
            <p className="text-[10px] text-[var(--text-muted)]">Hitung besaran yang belum diketahui</p>
          </div>
        </div>
        <button type="button" onClick={reset} className="icon-btn h-8 w-8" aria-label="Reset kalkulator">
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="theme-segment mb-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {targets.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTarget(item.id)}
                className={cn(target === item.id && 'active')}
                aria-pressed={target === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3.5">
            {fields.map((field) => (
              <div key={field.label}>
                <label className="field-label" htmlFor={`calc-${field.label}`}>
                  <span>{field.label}</span>
                  <span className="text-[10px] font-normal text-[var(--text-muted)]">{field.unit}</span>
                </label>
                <input
                  id={`calc-${field.label}`}
                  type="number"
                  className="field"
                  value={field.value}
                  onChange={(event) => field.set(event.target.value)}
                  min={field.min}
                  step={field.step}
                  inputMode="decimal"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            <Sigma className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span>
              Gunakan resultan gaya bila ada beberapa gaya. Untuk lantai kasar, kurangi gaya gesek
              terlebih dahulu.
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_65%)] p-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {active.name}
            </p>
            <div className="mt-2 min-h-[52px]">
              <Formula tex={active.formula} display className="overflow-x-auto" />
            </div>

            {result.value !== null ? (
              <>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-[var(--font-mono)] text-[2rem] font-semibold leading-none tracking-tight text-[var(--text)]">
                    {formatNumber(result.value, 2)}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">{active.unit}</span>
                </div>
                <p className="mt-2 font-[var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                  {result.substitution} = {formatNumber(result.value, 2)} {active.unit}
                </p>
              </>
            ) : (
              <p className="mt-3 text-[11px] leading-relaxed text-[var(--danger)]">{result.error}</p>
            )}
          </div>

          <Link
            to="/simulasi"
            className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)] transition hover:gap-2.5"
          >
            Coba di lab virtual
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
