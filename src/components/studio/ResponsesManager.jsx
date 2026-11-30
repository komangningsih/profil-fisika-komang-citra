import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Check,
  ChevronDown,
  Download,
  Inbox,
  Info,
  Search,
  Trash2,
  Trophy,
  X,
} from 'lucide-react'
import { useContent } from '../../lib/content'
import { cn, formatDate, isQuizAnswerCorrect } from '../../lib/utils'
import ConfirmDialog from './ConfirmDialog'

const typeLabels = {
  multiple_choice: 'Pilihan ganda',
  number: 'Isian singkat',
  essay: 'Uraian',
}

export default function ResponsesManager({ notify }) {
  const { responses, getQuizById, clearResponses, isRemote } = useContent()
  const [query, setQuery] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [clearing, setClearing] = useState(false)

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return responses
    return responses.filter(
      (response) =>
        response.student_name?.toLowerCase().includes(search) ||
        response.quiz_title?.toLowerCase().includes(search),
    )
  }, [responses, query])

  const exportJson = () => {
    if (responses.length === 0) {
      notify('error', 'Belum ada respons untuk diekspor.')
      return
    }
    const blob = new Blob([JSON.stringify(responses, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `respons-kuis-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    notify('success', 'Respons berhasil diekspor sebagai JSON.')
  }

  const requestClear = () => {
    setConfirm(true)
  }

  return (
    <>
      <div className="card p-4 md:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-[var(--font-display)] text-[14px] font-semibold text-[var(--text)]">
              Respons siswa
            </h2>
            <p className="text-[10px] text-[var(--text-muted)]">
              {responses.length} respons tersimpan{' '}
              {isRemote ? 'di database Supabase.' : 'di browser ini (mode demo lokal).'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" className="btn btn-secondary btn-sm" onClick={exportJson}>
              <Download className="h-3.5 w-3.5" />
              Ekspor JSON
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={requestClear}
              disabled={responses.length === 0}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hapus semua
            </button>
          </div>
        </div>

        <div className="relative mt-4 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            className="field pl-10"
            placeholder="Cari nama siswa atau judul kuis…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Cari respons"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-2.5">
        {filtered.map((response) => {
          const quiz = getQuizById(response.quiz_id)
          const initials = (response.student_name || '?')
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase()

          return (
            <details key={response.id} className="card group overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] font-[var(--font-display)] text-[11px] font-bold text-[var(--accent)]">
                  {initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-[var(--text)]">
                    {response.student_name}
                  </p>
                  <p className="truncate text-[10px] text-[var(--text-muted)]">
                    {response.quiz_title || quiz?.title || 'Kuis'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {response.total > 0 ? (
                    <>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold',
                          response.percent >= 70
                            ? 'border-[color-mix(in_srgb,var(--success)_32%,transparent)] bg-[color-mix(in_srgb,var(--success)_8%,transparent)] text-[var(--success)]'
                            : 'border-[color-mix(in_srgb,var(--warning)_32%,transparent)] bg-[color-mix(in_srgb,var(--warning)_8%,transparent)] text-[var(--warning)]',
                        )}
                      >
                        <Trophy className="h-3 w-3" />
                        {response.correct}/{response.total} · {response.percent}%
                      </span>
                    </>
                  ) : (
                    <span className="chip text-[9px]">Uraian</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[9px] text-[var(--text-muted)]">
                    <CalendarDays className="h-3 w-3" />
                    {formatDate(response.submitted_at, true)}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[var(--text-muted)] transition group-open:rotate-180" />
                </div>
              </summary>

              <div className="border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_18%,transparent)] p-4">
                {quiz ? (
                  <div className="grid gap-3">
                    {quiz.questions.map((question, index) => {
                      const answer = response.answers?.[question.id]
                      const correct = isQuizAnswerCorrect(question, answer)
                      const isEssay = question.question_type === 'essay'
                      return (
                        <div
                          key={question.id}
                          className="rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_35%,transparent)] p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-wide text-[var(--text-muted)]">
                              Soal {index + 1} · {typeLabels[question.question_type]}
                            </span>
                            {!isEssay && (
                              <span
                                className={cn(
                                  'inline-flex items-center gap-1 text-[9px] font-semibold',
                                  correct ? 'text-[var(--success)]' : 'text-[var(--danger)]',
                                )}
                              >
                                {correct ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                                {correct ? 'Benar' : 'Salah'}
                              </span>
                            )}
                            {isEssay && <span className="text-[9px] text-[var(--text-muted)]">Terekam</span>}
                          </div>

                          <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-[var(--text)]">
                            {question.question_text}
                          </p>

                          <div className="mt-2 grid gap-1.5 text-[10.5px] sm:grid-cols-2">
                            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5">
                              <p className="text-[8px] uppercase tracking-wide text-[var(--text-muted)]">
                                Jawaban siswa
                              </p>
                              <p
                                className={cn(
                                  'mt-0.5 whitespace-pre-wrap leading-relaxed',
                                  isEssay
                                    ? 'text-[var(--text-soft)]'
                                    : correct
                                      ? 'text-[var(--success)]'
                                      : 'text-[var(--danger)]',
                                )}
                              >
                                {formatAnswer(question, answer)}
                              </p>
                            </div>
                            {!isEssay && (
                              <div className="rounded-lg border border-[color-mix(in_srgb,var(--success)_24%,var(--border))] bg-[color-mix(in_srgb,var(--success)_5%,transparent)] px-2.5 py-1.5">
                                <p className="text-[8px] uppercase tracking-wide text-[var(--text-muted)]">
                                  Kunci
                                </p>
                                <p className="mt-0.5 text-[var(--success)]">
                                  {question.question_type === 'multiple_choice'
                                    ? question.options?.[Number(question.correct_answer)] || '—'
                                    : question.correct_answer || '—'}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start gap-2 rounded-lg border border-[color-mix(in_srgb,var(--warning)_30%,transparent)] bg-[color-mix(in_srgb,var(--warning)_6%,transparent)] px-3 py-2 text-[10px] text-[var(--warning)]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      Kuis ini sudah dihapus. Jawaban mentah tetap ditampilkan di bawah.
                    </div>
                    <pre className="mt-2 overflow-x-auto rounded-lg bg-[var(--code-bg)] p-3 font-[var(--font-mono)] text-[9px] text-[var(--text-muted)]">
                      {JSON.stringify(response.answers || {}, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </details>
          )
        })}
      </div>

      {responses.length === 0 && (
        <div className="card mt-4 px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
            <Inbox className="h-6 w-6" />
          </span>
          <h2 className="h-card mt-4 text-lg text-[var(--text)]">Belum ada respons siswa.</h2>
          <p className="mx-auto mt-1 max-w-sm text-[12px] leading-relaxed text-[var(--text-muted)]">
            Setelah siswa mengerjakan kuis di perangkat ini, respons akan muncul di sini. Coba
            kerjakan salah satu kuis untuk melihat alurnya.
          </p>
          <Link to="/kuis" className="btn btn-primary btn-sm mt-5">
            Coba kerjakan kuis
          </Link>
        </div>
      )}

      {responses.length > 0 && filtered.length === 0 && (
        <div className="card mt-4 px-6 py-10 text-center">
          <p className="text-[12px] text-[var(--text-muted)]">
            Tidak ada respons yang cocok dengan pencarian &quot;{query}&quot;.
          </p>
        </div>
      )}

      <ConfirmDialog
        open={confirm}
        title="Hapus semua respons?"
        description={
          isRemote
            ? 'Seluruh jawaban siswa akan dihapus permanen dari database Supabase. Materi dan kuis tidak terpengaruh.'
            : 'Seluruh jawaban siswa yang tersimpan di browser ini akan dihapus permanen. Materi dan kuis tidak terpengaruh.'
        }
        confirmLabel={clearing ? 'Menghapus…' : 'Hapus semua respons'}
        onCancel={() => setConfirm(false)}
        onConfirm={async () => {
          setConfirm(false)
          setClearing(true)
          try {
            await clearResponses()
            notify('success', 'Semua respons telah dihapus.')
          } catch (error) {
            notify('error', error.message || 'Gagal menghapus respons.')
          } finally {
            setClearing(false)
          }
        }}
      />
    </>
  )
}

function formatAnswer(question, answer) {
  if (answer === undefined || answer === null || String(answer).trim() === '') return '—'
  if (question.question_type === 'multiple_choice') {
    const index = Number(answer)
    return question.options?.[index] || `Pilihan ${String.fromCharCode(65 + index)}`
  }
  return String(answer)
}
