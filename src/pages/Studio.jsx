import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  CloudOff,
  Database,
  ExternalLink,
  FileText,
  Inbox,
  Info,
  ListChecks,
  Loader2,
  LogOut,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { useContent } from '../lib/content'
import { useAuth } from '../lib/auth'
import { cn, formatNumber } from '../lib/utils'
import MaterialManager from '../components/studio/MaterialManager'
import QuizManager from '../components/studio/QuizManager'
import ResponsesManager from '../components/studio/ResponsesManager'
import StudioAuth from '../components/studio/StudioAuth'
import ConfirmDialog from '../components/studio/ConfirmDialog'
import Toast from '../components/studio/Toast'

const tabs = [
  { id: 'materi', label: 'Materi', icon: FileText },
  { id: 'kuis', label: 'Kuis', icon: ClipboardCheck },
  { id: 'respons', label: 'Respons', icon: Inbox },
]

export default function Studio() {
  const auth = useAuth()
  const { materials, quizzes, responses, resetContent, status, syncError, needsSeed, reload } =
    useContent()
  const [tab, setTab] = useState('materi')
  const [toast, setToast] = useState(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [resetting, setResetting] = useState(false)

  const { isRemote, user, isTeacher, loading: authLoading, signOut } = auth

  const questionCount = useMemo(
    () => quizzes.reduce((total, quiz) => total + (quiz.questions?.length || 0), 0),
    [quizzes],
  )

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = (type, message) => setToast({ type, message })

  const runReset = async () => {
    setResetting(true)
    try {
      await resetContent()
      setResetOpen(false)
      notify('success', 'Data contoh berhasil dimuat ulang.')
    } catch (error) {
      notify('error', error.message || 'Gagal memuat data contoh.')
    } finally {
      setResetting(false)
    }
  }

  // ---------------------------------------------------------------
  // Gerbang akses: Supabase aktif → wajib login guru
  // ---------------------------------------------------------------
  if (isRemote) {
    if (authLoading || status === 'loading') {
      return (
        <section className="shell flex min-h-[68vh] items-center justify-center py-16">
          <span className="inline-flex items-center gap-3 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border-strong)] border-t-[var(--accent)]" />
            Memeriksa sesi guru
          </span>
        </section>
      )
    }

    if (!user) {
      return (
        <>
          <StudioAuth />
          <Toast toast={toast} onClose={() => setToast(null)} />
        </>
      )
    }

    if (!isTeacher) {
      return (
        <section className="shell flex min-h-[68vh] items-center py-12 md:py-16">
          <div className="card relative mx-auto w-full max-w-md overflow-hidden p-6 text-center md:p-8">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--warning)_30%,var(--border))] bg-[color-mix(in_srgb,var(--warning)_8%,transparent)] text-[var(--warning)]">
              <ShieldAlert className="h-6 w-6" />
            </span>
            <h1 className="h-display mt-4 text-[clamp(1.5rem,4vw,2rem)] text-[var(--text)]">
              Akses terbatas untuk guru.
            </h1>
            <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-muted)]">
              Kamu masuk sebagai{' '}
              <span className="font-semibold text-[var(--text-soft)]">{user.email}</span>, tetapi
              akun ini belum memiliki peran <code className="font-mono">teacher</code>. Minta admin
              menjalankan:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-left font-[var(--font-mono)] text-[9.5px] leading-relaxed text-[var(--text-soft)]">
{`update public.profiles\nset role = 'teacher'\nwhere email = '${user.email}';`}
            </pre>
            <button
              type="button"
              className="btn btn-secondary btn-sm mt-5"
              onClick={() => signOut()}
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
          <Toast toast={toast} onClose={() => setToast(null)} />
        </section>
      )
    }
  }

  const stats = [
    {
      icon: FileText,
      value: materials.length,
      label: 'Materi',
      detail: 'modul aktif',
      className:
        'border-[color-mix(in_srgb,var(--accent)_24%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] text-[var(--accent)]',
    },
    {
      icon: ClipboardCheck,
      value: quizzes.length,
      label: 'Kuis',
      detail: 'paket latihan',
      className:
        'border-[color-mix(in_srgb,var(--accent-2)_24%,var(--border))] bg-[color-mix(in_srgb,var(--accent-2)_6%,transparent)] text-[var(--accent-2)]',
    },
    {
      icon: ListChecks,
      value: questionCount,
      label: 'Soal',
      detail: 'tersusun',
      className:
        'border-[color-mix(in_srgb,var(--force)_26%,var(--border))] bg-[color-mix(in_srgb,var(--force)_6%,transparent)] text-[var(--force)]',
    },
    {
      icon: Inbox,
      value: responses.length,
      label: 'Respons',
      detail: 'dari siswa',
      className:
        'border-[color-mix(in_srgb,var(--success)_26%,var(--border))] bg-[color-mix(in_srgb,var(--success)_6%,transparent)] text-[var(--success)]',
    },
  ]

  // ---------------------------------------------------------------
  // Banner status penyimpanan: lokal / Supabase siap / butuh seed / error
  // ---------------------------------------------------------------
  const storageChip = isRemote ? (
    <span className="chip">
      <Database className="h-3 w-3 text-[var(--success)]" />
      Supabase PostgreSQL
    </span>
  ) : (
    <span className="chip">
      <Shield className="h-3 w-3 text-[var(--success)]" />
      Mode demo lokal
    </span>
  )

  let banner = null
  if (isRemote && syncError) {
    banner = {
      tone: 'danger',
      icon: CloudOff,
      title: 'Tidak dapat terhubung ke Supabase.',
      body: (
        <>
          {syncError} Portal menampilkan konten contoh sementara. Periksa{' '}
          <code className="font-mono">VITE_SUPABASE_URL</code>,{' '}
          <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>, dan status project Supabase.
        </>
      ),
      action: (
        <button type="button" className="btn btn-secondary btn-sm shrink-0" onClick={() => reload()}>
          <RotateCcw className="h-3.5 w-3.5" />
          Coba lagi
        </button>
      ),
    }
  } else if (isRemote && needsSeed) {
    banner = {
      tone: 'warning',
      icon: AlertTriangle,
      title: 'Database masih kosong.',
      body: (
        <>
          Tabel Supabase belum berisi materi. Portal menampilkan data contoh sebagai pratinjau —
          muat data contoh ke database agar konten tersimpan permanen dan siswa dapat mengerjakan
          kuis.
        </>
      ),
      action: (
        <button
          type="button"
          className="btn btn-secondary btn-sm shrink-0"
          onClick={runReset}
          disabled={resetting}
        >
          {resetting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Database className="h-3.5 w-3.5" />
          )}
          Muat data contoh
        </button>
      ),
    }
  } else if (isRemote) {
    banner = {
      tone: 'success',
      icon: CheckCircle2,
      title: 'Tersambung ke Supabase PostgreSQL.',
      body: (
        <>
          Materi, kuis, dan respons siswa disimpan di database Supabase dan tersedia untuk semua
          perangkat. Perubahan di Studio langsung dipublikasikan ke portal siswa.
        </>
      ),
      action: (
        <button
          type="button"
          className="btn btn-secondary btn-sm shrink-0"
          onClick={() => setResetOpen(true)}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset data contoh
        </button>
      ),
    }
  } else {
    banner = {
      tone: 'warning',
      icon: Info,
      title: 'Mode demo lokal tanpa server.',
      body: (
        <>
          Semua materi, kuis, dan respons disimpan di{' '}
          <code className="font-mono text-[var(--text-soft)]">localStorage</code> browser ini dan
          hanya terlihat di perangkat yang sama. Untuk penyimpanan permanen multi-perangkat, isi{' '}
          <code className="font-mono">VITE_SUPABASE_URL</code> dan{' '}
          <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> di{' '}
          <code className="font-mono">.env.local</code> (lihat README).
        </>
      ),
      action: (
        <button
          type="button"
          className="btn btn-secondary btn-sm shrink-0"
          onClick={() => setResetOpen(true)}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset data contoh
        </button>
      ),
    }
  }

  const bannerClass = {
    danger:
      'border-[color-mix(in_srgb,var(--danger)_24%,var(--border))] bg-[color-mix(in_srgb,var(--danger)_5%,transparent)]',
    warning:
      'border-[color-mix(in_srgb,var(--warning)_24%,var(--border))] bg-[color-mix(in_srgb,var(--warning)_5%,transparent)]',
    success:
      'border-[color-mix(in_srgb,var(--success)_24%,var(--border))] bg-[color-mix(in_srgb,var(--success)_5%,transparent)]',
  }[banner.tone]

  const bannerIconClass =
    banner.tone === 'success'
      ? 'text-[var(--success)]'
      : banner.tone === 'danger'
        ? 'text-[var(--danger)]'
        : 'text-[var(--warning)]'

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-7 pt-10 md:pb-9 md:pt-14">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <span className="eyebrow">Ruang guru</span>
              <h1 className="h-display mt-3 text-[clamp(2.2rem,4.8vw,3.4rem)] text-[var(--text)]">
                Studio <span className="text-gradient">konten.</span>
              </h1>
              <p className="lede mt-3 max-w-2xl text-[13.5px]">
                Tulis materi dengan Markdown dan LaTeX, susun soal seperti Google Forms, lalu
                pratinjau hasilnya sebelum dipublikasikan ke portal siswa.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">
                  <Sparkles className="h-3 w-3" />
                  Tanpa kode
                </span>
                {storageChip}
                <Link
                  to="/materi"
                  className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--text-muted)] transition hover:gap-2.5 hover:text-[var(--accent)]"
                >
                  Lihat hasil publikasi
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-[420px]">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className={cn(
                      'rounded-2xl border px-3.5 py-3 backdrop-blur',
                      stat.className,
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <Icon className="h-3.5 w-3.5" />
                      <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.12em] opacity-70">
                        {stat.label}
                      </span>
                    </div>
                    <p className="mt-2 font-[var(--font-display)] text-2xl font-bold leading-none text-[var(--text)]">
                      {formatNumber(stat.value, 0)}
                    </p>
                    <p className="mt-1 text-[9px] text-[var(--text-muted)]">{stat.detail}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div
            className={cn(
              'mt-7 flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between',
              bannerClass,
            )}
          >
            <div className="flex items-start gap-2.5">
              <banner.icon className={cn('mt-0.5 h-4 w-4 shrink-0', bannerIconClass)} />
              <div>
                <p className="text-[11px] font-semibold text-[var(--text)]">{banner.title}</p>
                <p className="mt-0.5 max-w-2xl text-[10px] leading-relaxed text-[var(--text-muted)]">
                  {banner.body}
                </p>
              </div>
            </div>
            {banner.action}
          </div>
        </div>
      </section>

      <section className="shell pb-16 md:pb-20">
        <div className="card sticky top-[82px] z-30 mb-5 flex items-center gap-1 overflow-x-auto p-1.5 backdrop-blur-xl">
          <div className="flex min-w-max items-center gap-1" role="tablist" aria-label="Bagian studio konten">
            {tabs.map((item) => {
              const Icon = item.icon
              const active = tab === item.id
              const count =
                item.id === 'materi'
                  ? materials.length
                  : item.id === 'kuis'
                    ? quizzes.length
                    : responses.length
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`studio-tab-${item.id}`}
                  aria-selected={active}
                  aria-controls={`studio-panel-${item.id}`}
                  className={cn('admin-tab', active && 'active')}
                  onClick={() => setTab(item.id)}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 font-[var(--font-mono)] text-[8.5px]',
                      active
                        ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)]'
                        : 'bg-[var(--surface-2)] text-[var(--text-muted)]',
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
          <span className="ml-auto hidden shrink-0 pr-2 font-[var(--font-mono)] text-[9px] text-[var(--text-muted)] lg:inline">
            {tab === 'materi'
              ? 'Markdown + LaTeX'
              : tab === 'kuis'
                ? 'Google Forms style'
                : 'Ekspor JSON'}
          </span>
        </div>

        <div
          role="tabpanel"
          id={`studio-panel-${tab}`}
          aria-labelledby={`studio-tab-${tab}`}
        >
          {tab === 'materi' && <MaterialManager notify={notify} />}
          {tab === 'kuis' && <QuizManager notify={notify} />}
          {tab === 'respons' && <ResponsesManager notify={notify} />}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border)] pt-5 text-[9.5px] leading-relaxed text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Tips: buka halaman materi atau kuis di tab baru untuk memeriksa hasil setelah menyimpan.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/simulasi" className="transition hover:text-[var(--accent)]">
              Lab virtual
            </Link>
            <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
            <Link to="/kuis" className="transition hover:text-[var(--accent)]">
              Halaman kuis siswa
            </Link>
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={resetOpen}
        title={isRemote ? 'Muat ulang data contoh ke database?' : 'Kembalikan data contoh?'}
        description={
          isRemote
            ? 'Materi dan kuis contoh akan ditulis ke tabel Supabase (data yang sudah ada ditimpa), dan seluruh respons siswa akan dihapus. Tindakan ini tidak dapat dibatalkan.'
            : 'Seluruh materi, kuis, dan respons yang pernah dibuat di browser ini akan dihapus, lalu diganti dengan konten awal Hukum Newton. Tindakan ini tidak dapat dibatalkan.'
        }
        confirmLabel={resetting ? 'Memproses…' : isRemote ? 'Muat ke database' : 'Reset semua data'}
        onCancel={() => setResetOpen(false)}
        onConfirm={runReset}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
