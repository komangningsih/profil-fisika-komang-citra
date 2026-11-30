import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  CheckCircle2,
  ClipboardCheck,
  Info,
  ListChecks,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  UserRound,
  X,
} from 'lucide-react'
import Markdown from './Markdown'
import { useContent } from '../lib/content'
import { cn, formatDate, isQuizAnswerCorrect, scoreQuiz } from '../lib/utils'

const typeLabels = {
  multiple_choice: 'Pilihan ganda',
  number: 'Isian singkat',
  essay: 'Uraian',
}

export default function QuizRunner({ quiz, material }) {
  const { addResponse } = useContent()
  const [name, setName] = useState('')
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const formTopRef = useRef(null)

  const scorable = useMemo(
    () => quiz.questions.filter((question) => question.question_type !== 'essay'),
    [quiz.questions],
  )
  const answeredCount = quiz.questions.filter((question) =>
    String(answers[question.id] ?? '').trim(),
  ).length
  const progress = quiz.questions.length ? Math.round((answeredCount / quiz.questions.length) * 100) : 0

  const setAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
    setError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Tulis namamu terlebih dahulu agar jawaban dapat dicatat.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const unanswered = quiz.questions.filter(
      (question) => !String(answers[question.id] ?? '').trim(),
    )
    if (unanswered.length > 0) {
      setError(`Masih ada ${unanswered.length} soal yang belum dijawab.`)
      document
        .getElementById(`question-${unanswered[0].id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    const score = scoreQuiz(quiz, answers)
    setSubmitting(true)
    setError('')
    try {
      const record = await addResponse({
        quiz_id: quiz.id,
        quiz_title: quiz.title,
        material_id: quiz.material_id || '',
        student_name: name.trim(),
        answers,
        ...score,
      })
      setResult({ ...score, response_id: record?.id, submitted_at: record?.submitted_at })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (submitError) {
      setError(submitError.message || 'Gagal mengirim jawaban. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  const retry = () => {
    setAnswers({})
    setResult(null)
    setError('')
  }

  if (result) {
    return (
      <ResultView
        quiz={quiz}
        material={material}
        result={result}
        answers={answers}
        name={name}
        onRetry={retry}
      />
    )
  }

  return (
    <form onSubmit={submit} ref={formTopRef} className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="grid gap-4">
        <div className="card p-5 md:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] text-[var(--accent)]">
              <UserRound className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <label htmlFor="student-name" className="field-label">
                Nama lengkap
                <span className="text-[10px] font-normal text-[var(--text-muted)]">wajib</span>
              </label>
              <input
                id="student-name"
                className="field"
                placeholder="Contoh: Ni Putu Ayu Lestari"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setError('')
                }}
                autoComplete="name"
                maxLength={100}
              />
              <p className="field-hint">
                Namamu hanya dipakai untuk mencatat hasil latihan di perangkat ini.
              </p>
            </div>
          </div>
        </div>

        {quiz.questions.map((question, index) => {
          const selected = answers[question.id]
          return (
            <div
              key={question.id}
              id={`question-${question.id}`}
              className="card scroll-mt-28 p-5 md:p-6"
            >
              <div className="flex gap-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] font-[var(--font-mono)] text-[11px] font-semibold text-[var(--accent)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="chip">{typeLabels[question.question_type] || 'Soal'}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">
                      {question.question_type === 'essay' ? 'Direkam, tidak dinilai otomatis' : '1 poin'}
                    </span>
                  </div>

                  <div className="q-prose text-[14px] font-medium leading-relaxed text-[var(--text)]">
                    <Markdown>{question.question_text}</Markdown>
                  </div>

                  <div className="mt-4">
                    {question.question_type === 'multiple_choice' && (
                      <div className="grid gap-2">
                        {(question.options || []).map((option, optionIndex) => {
                          const isSelected = String(selected) === String(optionIndex)
                          return (
                            <button
                              key={`${question.id}-option-${optionIndex}`}
                              type="button"
                              className={cn('option-card', isSelected && 'selected')}
                              onClick={() => setAnswer(question.id, String(optionIndex))}
                              aria-pressed={isSelected}
                            >
                              <span className="option-letter">
                                {String.fromCharCode(65 + optionIndex)}
                              </span>
                              <span className="pt-0.5 text-[13px] leading-relaxed text-[var(--text-soft)]">
                                {option}
                              </span>
                            </button>
                          )
                        })}
                        {(!question.options || question.options.length === 0) && (
                          <p className="text-[11px] text-[var(--danger)]">
                            Opsi jawaban belum diisi oleh pembuat kuis.
                          </p>
                        )}
                      </div>
                    )}

                    {question.question_type === 'number' && (
                      <div>
                        <label className="field-label" htmlFor={`answer-${question.id}`}>
                          Jawabanmu
                          <span className="text-[10px] font-normal text-[var(--text-muted)]">
                            gunakan titik atau koma untuk desimal
                          </span>
                        </label>
                        <input
                          id={`answer-${question.id}`}
                          type="text"
                          inputMode="decimal"
                          className="field max-w-[260px] font-[var(--font-mono)]"
                          placeholder="Tulis angka…"
                          value={selected ?? ''}
                          onChange={(event) => setAnswer(question.id, event.target.value)}
                        />
                      </div>
                    )}

                    {question.question_type === 'essay' && (
                      <div>
                        <label className="field-label" htmlFor={`answer-${question.id}`}>
                          Jawaban uraian
                          <span className="text-[10px] font-normal text-[var(--text-muted)]">
                            {String(selected ?? '').length} karakter
                          </span>
                        </label>
                        <textarea
                          id={`answer-${question.id}`}
                          className="field min-h-[110px]"
                          placeholder="Tulis penjelasanmu dengan kalimat sendiri…"
                          value={selected ?? ''}
                          onChange={(event) => setAnswer(question.id, event.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {error && (
          <div className="alert-error flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12px] font-semibold text-[var(--text)]">
              Sudah siap mengumpulkan?
            </p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
              {answeredCount} dari {quiz.questions.length} soal terjawab ·{' '}
              {scorable.length} soal dinilai otomatis
            </p>
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {submitting ? 'Mengirim…' : 'Kumpulkan jawaban'}
          </button>
        </div>
      </div>

      <aside className="h-fit lg:sticky lg:top-24">
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-[var(--accent)]" />
            <h3 className="font-[var(--font-display)] text-[13px] font-semibold text-[var(--text)]">
              Progres pengerjaan
            </h3>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-[var(--font-mono)] text-2xl font-semibold text-[var(--text)]">
              {progress}%
            </span>
            <span className="text-[10px] text-[var(--text-muted)]">
              {answeredCount}/{quiz.questions.length}
            </span>
          </div>
          <div className="quiz-progress mt-2">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-4 grid gap-1.5">
            {quiz.questions.map((question, index) => {
              const isAnswered = String(answers[question.id] ?? '').trim()
              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(`question-${question.id}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11px] text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                >
                  <span>Soal {index + 1}</span>
                  {isAnswered ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                  ) : (
                    <span className="h-3.5 w-3.5 rounded-full border border-[var(--border-strong)]" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3 text-[10px] leading-relaxed text-[var(--text-muted)]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
          <span>
            Soal pilihan ganda dan isian singkat dinilai otomatis. Jawaban uraian tetap direkam untuk
            kamu periksa kembali.
          </span>
        </div>
      </aside>
    </form>
  )
}

function ResultView({ quiz, material, result, answers, name, onRetry }) {
  const isPerfect = result.total > 0 && result.percent === 100
  const essayCount = quiz.questions.filter((question) => question.question_type === 'essay').length

  return (
    <div>
      <div className="card overflow-hidden">
        <div className="relative p-6 md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_60%)]" />
          <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="score-ring shrink-0" style={{ '--score': result.percent }}>
              <div className="text-center">
                <p className="font-[var(--font-mono)] text-3xl font-semibold leading-none text-[var(--text)]">
                  {result.total > 0 ? result.percent : '✓'}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {result.total > 0 ? 'Nilai' : 'Terekam'}
                </p>
              </div>
            </div>

            <div className="flex-1">
              <span className="chip chip-accent">
                <Trophy className="h-3 w-3" />
                {isPerfect ? 'Sempurna!' : result.total > 0 ? 'Kuis selesai' : 'Jawaban tersimpan'}
              </span>
              <h2 className="h-display mt-3 text-2xl text-[var(--text)] sm:text-3xl">
                {isPerfect ? 'Semua benar, luar biasa!' : result.total > 0 ? 'Terus eksplorasi, kamu makin paham.' : 'Jawabanmu sudah direkam.'}
              </h2>
              <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-soft)]">
                <strong className="text-[var(--text)]">{name}</strong>, kamu menjawab{' '}
                {result.total > 0 ? (
                  <>
                    <strong className="text-[var(--text)]">{result.correct}</strong> dari{' '}
                    <strong className="text-[var(--text)]">{result.total}</strong> soal yang dinilai
                    otomatis dengan benar.
                  </>
                ) : (
                  'seluruh soal uraian. Tidak ada nilai otomatis untuk kuis ini.'
                )}{' '}
                {essayCount > 0 &&
                  `${essayCount} jawaban uraian direkam dan bisa kamu bandingkan dengan contoh jawaban.`}
              </p>
              <p className="mt-2 text-[10px] text-[var(--text-muted)]">
                Dikirim {formatDate(result.submitted_at || new Date().toISOString(), true)} ·{' '}
                {quiz.title}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ulangi kuis
                </button>
                <Link to="/kuis" className="btn btn-secondary btn-sm">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Daftar kuis
                </Link>
                {material && (
                  <Link to={`/materi/${material.slug}`} className="btn btn-ghost btn-sm">
                    Baca materi
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-[var(--accent)]" />
        <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--text)]">
          Pembahasan jawaban
        </h3>
      </div>

      <div className="mt-4 grid gap-4">
        {quiz.questions.map((question, index) => (
          <ReviewCard
            key={question.id}
            question={question}
            index={index}
            answer={answers[question.id]}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center">
        <Link to="/kuis" className="btn btn-secondary btn-sm">
          <ClipboardCheck className="h-3.5 w-3.5" />
          Kembali ke daftar kuis
        </Link>
      </div>
    </div>
  )
}

function ReviewCard({ question, index, answer }) {
  const correct = isQuizAnswerCorrect(question, answer)
  const isEssay = question.question_type === 'essay'
  const options = question.options || []
  const correctIndex = Number(question.correct_answer)

  const statusLabel = isEssay ? 'Terekam' : correct ? 'Benar' : 'Salah'
  const statusClass = isEssay
    ? 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-soft)]'
    : correct
      ? 'border-[color-mix(in_srgb,var(--success)_35%,transparent)] bg-[color-mix(in_srgb,var(--success)_10%,transparent)] text-[var(--success)]'
      : 'border-[color-mix(in_srgb,var(--danger)_35%,transparent)] bg-[color-mix(in_srgb,var(--danger)_9%,transparent)] text-[var(--danger)]'

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
          Soal {index + 1} · {typeLabels[question.question_type]}
        </span>
        <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold', statusClass)}>
          {isEssay ? <Info className="h-3 w-3" /> : correct ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
          {statusLabel}
        </span>
      </div>

      <div className="q-prose mt-2 text-[13.5px] font-medium text-[var(--text)]">
        <Markdown>{question.question_text}</Markdown>
      </div>

      {question.question_type === 'multiple_choice' && (
        <div className="mt-3 grid gap-2">
          {options.map((option, optionIndex) => {
            const isCorrectOption = optionIndex === correctIndex
            const isUserOption = String(answer) === String(optionIndex)
            return (
              <div
                key={optionIndex}
                className={cn(
                  'option-card cursor-default',
                  isCorrectOption && 'correct',
                  isUserOption && !isCorrectOption && 'wrong',
                )}
              >
                <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                <span className="flex-1 pt-0.5 text-[12.5px] leading-relaxed text-[var(--text-soft)]">
                  {option}
                </span>
                {isCorrectOption && <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--success)]" />}
                {isUserOption && !isCorrectOption && <X className="mt-1 h-4 w-4 shrink-0 text-[var(--danger)]" />}
              </div>
            )
          })}
        </div>
      )}

      {question.question_type === 'number' && (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
            <p className="text-[9px] uppercase tracking-wide text-[var(--text-muted)]">Jawabanmu</p>
            <p className={cn('mt-0.5 font-[var(--font-mono)] text-sm', correct ? 'text-[var(--success)]' : 'text-[var(--danger)]')}>
              {answer || '—'}
            </p>
          </div>
          <div className="rounded-xl border border-[color-mix(in_srgb,var(--success)_26%,var(--border))] bg-[color-mix(in_srgb,var(--success)_6%,transparent)] px-3.5 py-2.5">
            <p className="text-[9px] uppercase tracking-wide text-[var(--text-muted)]">Jawaban benar</p>
            <p className="mt-0.5 font-[var(--font-mono)] text-sm text-[var(--success)]">
              {question.correct_answer || '—'}
            </p>
          </div>
        </div>
      )}

      {isEssay && (
        <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3">
          <p className="text-[9px] uppercase tracking-wide text-[var(--text-muted)]">Jawabanmu</p>
          <p className="mt-1 whitespace-pre-wrap text-[12px] leading-relaxed text-[var(--text-soft)]">
            {answer || '—'}
          </p>
        </div>
      )}

      {question.explanation && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-[color-mix(in_srgb,var(--accent)_20%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_5%,transparent)] px-3.5 py-2.5">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
          <div className="min-w-0 text-[11px] leading-relaxed text-[var(--text-soft)]">
            <span className="font-semibold text-[var(--text)]">
              {isEssay && question.correct_answer ? 'Contoh jawaban: ' : 'Pembahasan: '}
            </span>
            {isEssay && question.correct_answer ? (
              <span>{question.correct_answer}</span>
            ) : (
              <span>{question.explanation}</span>
            )}
            {isEssay && question.correct_answer && question.explanation && (
              <p className="mt-1 text-[var(--text-muted)]">{question.explanation}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
