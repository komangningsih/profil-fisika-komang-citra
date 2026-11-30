import { useState } from 'react'
import { AlertCircle, KeyRound, Loader2, LogIn, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../lib/auth'

export default function StudioAuth() {
  const { signIn, loading, error: authError, isRemote } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Isi email dan password guru.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await signIn(email, password)
    } catch (signInError) {
      setError(signInError.message || 'Gagal masuk. Periksa email dan password.')
    } finally {
      setSubmitting(false)
    }
  }

  const message = error || authError

  return (
    <section className="shell flex min-h-[68vh] items-center py-12 md:py-16">
      <div className="card relative mx-auto w-full max-w-md overflow-hidden p-6 md:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_68%)] blur-2xl" />

        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <h1 className="h-display mt-4 text-[clamp(1.6rem,4vw,2.1rem)] text-[var(--text)]">
          Masuk <span className="text-gradient">Studio.</span>
        </h1>
        <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-muted)]">
          Studio hanya untuk guru. Masuk dengan akun Supabase yang sudah diberi peran{' '}
          <code className="font-mono text-[var(--text-soft)]">teacher</code> untuk mengelola materi,
          kuis, dan respons siswa.
        </p>

        {!isRemote && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[color-mix(in_srgb,var(--warning)_30%,var(--border))] bg-[color-mix(in_srgb,var(--warning)_6%,transparent)] px-3 py-2.5">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
            <p className="text-[10px] leading-relaxed text-[var(--text-muted)]">
              Supabase belum dikonfigurasi. Isi <code className="font-mono">VITE_SUPABASE_URL</code>{' '}
              dan <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> di{' '}
              <code className="font-mono">.env.local</code> agar login aktif.
            </p>
          </div>
        )}

        <form className="mt-5 grid gap-3.5" onSubmit={submit}>
          <div>
            <label className="field-label" htmlFor="studio-email">
              Email guru
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="studio-email"
                type="email"
                autoComplete="email"
                className="field pl-9"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError('')
                }}
                placeholder="guru@sekolah.sch.id"
                disabled={submitting || !isRemote}
              />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="studio-password">
              Password
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="studio-password"
                type="password"
                autoComplete="current-password"
                className="field pl-9"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                }}
                placeholder="••••••••"
                disabled={submitting || !isRemote}
              />
            </div>
          </div>

          {message && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[color-mix(in_srgb,var(--danger)_30%,var(--border))] bg-[color-mix(in_srgb,var(--danger)_6%,transparent)] px-3 py-2 text-[10.5px] leading-relaxed text-[var(--danger)]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {message}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-sm mt-1 w-full"
            disabled={submitting || !isRemote}
          >
            {submitting || loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <LogIn className="h-3.5 w-3.5" />
            )}
            {submitting ? 'Memeriksa…' : 'Masuk ke Studio'}
          </button>
        </form>

        <p className="mt-4 text-center text-[9px] leading-relaxed text-[var(--text-muted)]">
          Belum punya akses? Minta guru admin membuat akun di Supabase Auth, lalu ubah perannya
          menjadi <code className="font-mono">teacher</code> pada tabel{' '}
          <code className="font-mono">profiles</code>.
        </p>
      </div>
    </section>
  )
}
