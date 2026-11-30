import { useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Check,
  ClipboardCheck,
  Eye,
  ListChecks,
  Loader2,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { emptyQuiz, useContent } from '../../lib/content'
import { cn, formatDate, uid } from '../../lib/utils'
import Markdown from '../Markdown'
import ConfirmDialog from './ConfirmDialog'

const typeLabels = {
  multiple_choice: 'Pilihan ganda',
  number: 'Isian singkat',
  essay: 'Uraian',
}

const typeShort = {
  multiple_choice: 'PG',
  number: 'Isian',
  essay: 'Uraian',
}

function createQuestion(type = 'multiple_choice') {
  return {
    id: uid('q'),
    question_type: type,
    question_text: '',
    options: type === 'multiple_choice' ? ['', '', '', ''] : [],
    correct_answer: type === 'multiple_choice' ? '0' : '',
    explanation: '',
  }
}

function createDraft() {
  return { ...emptyQuiz, questions: [createQuestion('multiple_choice')] }
}

export default function QuizManager({ notify }) {
  const { quizzes, materials, saveQuiz, deleteQuiz, getMaterialById } = useContent()
  const [draft, setDraft] = useState(createDraft)
  const [editingId, setEditingId] = useState('')
  const [mode, setMode] = useState('write')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  const selected = editingId ? quizzes.find((quiz) => quiz.id === editingId) : null
  const linkedMaterial = getMaterialById(draft.material_id)

  const startNew = () => {
    setDraft(createDraft())
    setEditingId('')
    setMode('write')
  }

  const edit = (quiz) => {
    setDraft(JSON.parse(JSON.stringify(quiz)))
    setEditingId(quiz.id)
    setMode('write')
    window.scrollTo({ top: 120, behavior: 'smooth' })
  }

  const update = (field) => (event) => {
    setDraft((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const updateQuestion = (questionId, patch) => {
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.map((question) =>
        question.id === questionId ? { ...question, ...patch } : question,
      ),
    }))
  }

  const changeType = (questionId, type) => {
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.map((question) => {
        if (question.id !== questionId) return question
        if (type === 'multiple_choice') {
          return {
            ...question,
            question_type: type,
            options:
              question.options && question.options.length >= 2
                ? question.options
                : ['', '', '', ''],
            correct_answer:
              question.question_type === 'multiple_choice' ? question.correct_answer || '0' : '0',
          }
        }
        if (type === 'number') {
          return {
            ...question,
            question_type: type,
            options: [],
            correct_answer: question.question_type === 'number' ? question.correct_answer : '',
          }
        }
        return { ...question, question_type: type, options: [], correct_answer: '' }
      }),
    }))
  }

  const removeQuestion = (questionId) => {
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.filter((question) => question.id !== questionId),
    }))
  }

  const moveQuestion = (questionId, direction) => {
    setDraft((prev) => {
      const index = prev.questions.findIndex((question) => question.id === questionId)
      const target = index + direction
      if (index < 0 || target < 0 || target >= prev.questions.length) return prev
      const questions = [...prev.questions]
      ;[questions[index], questions[target]] = [questions[target], questions[index]]
      return { ...prev, questions }
    })
  }

  const validate = () => {
    if (!draft.title.trim()) return 'Judul kuis wajib diisi.'
    if (draft.questions.length === 0) return 'Tambahkan minimal satu soal.'
    for (let index = 0; index < draft.questions.length; index += 1) {
      const question = draft.questions[index]
      if (!question.question_text.trim()) return `Pertanyaan soal ${index + 1} masih kosong.`
      if (question.question_type === 'multiple_choice') {
        if (!question.options || question.options.length < 2) {
          return `Soal ${index + 1} membutuhkan minimal dua pilihan.`
        }
        if (question.options.some((option) => !option.trim())) {
          return `Lengkapi semua pilihan jawaban pada soal ${index + 1}.`
        }
        const correctIndex = Number(question.correct_answer)
        if (
          !Number.isInteger(correctIndex) ||
          correctIndex < 0 ||
          correctIndex >= question.options.length
        ) {
          return `Tandai jawaban benar pada soal ${index + 1}.`
        }
      }
      if (
        question.question_type === 'number' &&
        !String(question.correct_answer ?? '').trim()
      ) {
        return `Isi jawaban benar untuk soal ${index + 1}.`
      }
    }
    return ''
  }

  const save = async () => {
    const error = validate()
    if (error) {
      notify('error', error)
      return
    }
    setBusy(true)
    try {
      await saveQuiz({
        ...draft,
        id: editingId,
        material_id: draft.material_id || '',
        title: draft.title.trim(),
        description: draft.description || '',
        questions: draft.questions.map((question) => ({
          ...question,
          question_text: question.question_text.trim(),
          options:
            question.question_type === 'multiple_choice'
              ? (question.options || []).map((option) => option.trim())
              : [],
        })),
      })
      notify('success', editingId ? 'Perubahan kuis berhasil disimpan.' : 'Kuis baru berhasil dibuat.')
      startNew()
    } catch (saveError) {
      notify('error', saveError.message || 'Gagal menyimpan kuis.')
    } finally {
      setBusy(false)
    }
  }

  const requestDelete = (quiz) => {
    setConfirm({
      title: 'Hapus kuis ini?',
      description: `"${quiz.title}" beserta respons yang tersimpan untuk kuis ini akan dihapus.`,
      confirmLabel: 'Hapus kuis',
      action: async () => {
        try {
          await deleteQuiz(quiz.id)
          if (editingId === quiz.id) startNew()
          notify('success', 'Kuis berhasil dihapus.')
        } catch (deleteError) {
          notify('error', deleteError.message || 'Gagal menghapus kuis.')
        }
      },
    })
  }

  return (
    <>
      <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="card h-fit p-4 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-[var(--font-display)] text-[13px] font-semibold text-[var(--text)]">
                Daftar kuis
              </h2>
              <p className="text-[9px] text-[var(--text-muted)]">{quizzes.length} kuis tersimpan</p>
            </div>
            <button
              type="button"
              className="icon-btn h-8 w-8"
              onClick={startNew}
              aria-label="Tambah kuis baru"
              title="Kuis baru"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 grid max-h-[560px] gap-1.5 overflow-y-auto pr-1">
            {quizzes.map((quiz) => {
              const active = quiz.id === editingId
              return (
                <div
                  key={quiz.id}
                  className={cn(
                    'group flex items-start gap-1 rounded-xl border p-2 transition',
                    active
                      ? 'border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_7%,transparent)]'
                      : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-2)]',
                  )}
                >
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => edit(quiz)}>
                    <p className="line-clamp-2 text-[11.5px] font-medium leading-snug text-[var(--text)]">
                      {quiz.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[8.5px] text-[var(--text-muted)]">
                      <span>{quiz.questions.length} soal</span>
                      <span className="h-0.5 w-0.5 rounded-full bg-current" />
                      <span>{getMaterialById(quiz.material_id)?.category || 'Mandiri'}</span>
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => requestDelete(quiz)}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[var(--text-muted)] opacity-60 transition hover:bg-[color-mix(in_srgb,var(--danger)_10%,transparent)] hover:text-[var(--danger)] group-hover:opacity-100"
                    aria-label={`Hapus ${quiz.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            })}
            {quizzes.length === 0 && (
              <p className="rounded-xl border border-dashed border-[var(--border)] px-3 py-6 text-center text-[10px] text-[var(--text-muted)]">
                Belum ada kuis. Buat kuis pertamamu.
              </p>
            )}
          </div>

          <div className="my-3 divider" />
          <button type="button" className="btn btn-secondary btn-sm w-full" onClick={startNew}>
            <Plus className="h-3.5 w-3.5" />
            Kuis baru
          </button>
        </aside>

        <section className="card p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                  {editingId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
                <h2 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--text)]">
                  {editingId ? 'Edit kuis' : 'Kuis baru'}
                </h2>
              </div>
              <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                Susun soal seperti Google Forms, lalu pratinjau sebelum menyimpan.
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
                {[
                  { id: 'write', label: 'Editor', icon: Pencil },
                  { id: 'preview', label: 'Pratinjau', icon: Eye },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[10px] font-medium transition',
                        mode === item.id
                          ? 'bg-[var(--surface-solid)] text-[var(--accent)] shadow-sm'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)]',
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {item.label}
                    </button>
                  )
                })}
              </div>
              {selected && (
                <button type="button" className="btn btn-danger btn-sm" onClick={() => requestDelete(selected)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="quiz-title">
                Judul kuis
                <span className="text-[9px] font-normal text-[var(--text-muted)]">wajib</span>
              </label>
              <input
                id="quiz-title"
                className="field"
                value={draft.title}
                onChange={update('title')}
                placeholder="Contoh: Kuis Hukum Newton"
              />
            </div>

            <div>
              <label className="field-label" htmlFor="quiz-material">
                Materi terkait
              </label>
              <select id="quiz-material" className="field" value={draft.material_id || ''} onChange={update('material_id')}>
                <option value="">Kuis mandiri (tanpa materi)</option>
                {materials.map((material) => (
                  <option key={material.id} value={material.id}>
                    {material.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="quiz-description">
                Deskripsi singkat
              </label>
              <input
                id="quiz-description"
                className="field"
                value={draft.description || ''}
                onChange={update('description')}
                placeholder="Apa yang diuji oleh kuis ini?"
              />
            </div>
          </div>

          <div className="my-5 divider" />

          {mode === 'write' ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Daftar soal ({draft.questions.length})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(typeLabels).map(([type, label]) => (
                    <button
                      key={type}
                      type="button"
                      className="preset-btn"
                      onClick={() =>
                        setDraft((prev) => ({ ...prev, questions: [...prev.questions, createQuestion(type)] }))
                      }
                    >
                      <Plus className="mr-1 inline h-3 w-3" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid gap-3">
                {draft.questions.map((question, index) => (
                  <QuestionEditor
                    key={question.id}
                    question={question}
                    index={index}
                    total={draft.questions.length}
                    onChange={(patch) => updateQuestion(question.id, patch)}
                    onTypeChange={(type) => changeType(question.id, type)}
                    onRemove={() => removeQuestion(question.id)}
                    onMove={(direction) => moveQuestion(question.id, direction)}
                  />
                ))}
                {draft.questions.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[var(--border)] px-4 py-10 text-center">
                    <ClipboardCheck className="mx-auto h-7 w-7 text-[var(--text-muted)] opacity-50" />
                    <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                      Belum ada soal. Tambahkan soal pertama di atas.
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <QuizPreview draft={draft} linkedMaterial={linkedMaterial} />
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-3 text-[9px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <ListChecks className="h-3 w-3" />
                {draft.questions.length} soal
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="h-3 w-3 text-[var(--success)]" />
                {draft.questions.filter((question) => question.question_type !== 'essay').length} dinilai otomatis
              </span>
              {selected && <span>Dibuat {formatDate(selected.created_at)}</span>}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-ghost btn-sm" onClick={startNew}>
                <X className="h-3.5 w-3.5" />
                Bersihkan
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={busy}>
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                {editingId ? 'Simpan perubahan' : 'Simpan kuis'}
              </button>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title}
        description={confirm?.description}
        confirmLabel={confirm?.confirmLabel}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          confirm?.action?.()
          setConfirm(null)
        }}
      />
    </>
  )
}

function QuestionEditor({ question, index, total, onChange, onTypeChange, onRemove, onMove }) {
  const isMultiple = question.question_type === 'multiple_choice'
  const isNumber = question.question_type === 'number'
  const isEssay = question.question_type === 'essay'
  const options = question.options || []
  const correctIndex = Number(question.correct_answer)

  const setOption = (optionIndex, value) => {
    const next = [...options]
    next[optionIndex] = value
    onChange({ options: next })
  }

  const addOption = () => {
    if (options.length >= 6) return
    onChange({ options: [...options, ''] })
  }

  const removeOption = (optionIndex) => {
    if (options.length <= 2) return
    const next = options.filter((_, idx) => idx !== optionIndex)
    let nextCorrect = correctIndex
    if (nextCorrect === optionIndex) nextCorrect = 0
    else if (nextCorrect > optionIndex) nextCorrect -= 1
    nextCorrect = Math.max(0, Math.min(nextCorrect, next.length - 1))
    onChange({ options: next, correct_answer: String(nextCorrect) })
  }

  return (
    <div className="question-editor">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_26%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] font-[var(--font-mono)] text-[10px] font-semibold text-[var(--accent)]">
            {index + 1}
          </span>
          <select
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-solid)] px-2 py-1 text-[10px] font-medium text-[var(--text)] outline-none focus:border-[var(--accent)]"
            value={question.question_type}
            onChange={(event) => onTypeChange(event.target.value)}
            aria-label={`Tipe soal ${index + 1}`}
          >
            {Object.entries(typeLabels).map(([type, label]) => (
              <option key={type} value={type}>
                {label}
              </option>
            ))}
          </select>
          <span className="chip py-0.5 text-[8px]">{typeShort[question.question_type]}</span>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="grid h-7 w-7 place-items-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] disabled:opacity-30"
            onClick={() => onMove(-1)}
            disabled={index === 0}
            aria-label="Pindah soal ke atas"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="grid h-7 w-7 place-items-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] disabled:opacity-30"
            onClick={() => onMove(1)}
            disabled={index === total - 1}
            aria-label="Pindah soal ke bawah"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="grid h-7 w-7 place-items-center rounded-lg text-[var(--text-muted)] transition hover:bg-[color-mix(in_srgb,var(--danger)_10%,transparent)] hover:text-[var(--danger)]"
            onClick={onRemove}
            aria-label="Hapus soal"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <textarea
        className="field mt-3 min-h-[68px] text-[12px]"
        value={question.question_text}
        onChange={(event) => onChange({ question_text: event.target.value })}
        placeholder="Tulis pertanyaan… (mendukung LaTeX, misalnya: Berapa percepatan jika $F = 20$ N dan $m = 4$ kg?)"
      />

      {isMultiple && (
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Pilihan jawaban
            </p>
            <p className="text-[8px] text-[var(--text-muted)]">Klik huruf untuk menandai kunci</p>
          </div>
          <div className="grid gap-1.5">
            {options.map((option, optionIndex) => {
              const isCorrect = optionIndex === correctIndex
              return (
                <div key={optionIndex} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChange({ correct_answer: String(optionIndex) })}
                    className={cn(
                      'grid h-7 w-7 shrink-0 place-items-center rounded-lg border font-[var(--font-mono)] text-[10px] font-semibold transition',
                      isCorrect
                        ? 'border-[var(--success)] bg-[var(--success)] text-[#04231a]'
                        : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
                    )}
                    aria-label={`Tandai pilihan ${String.fromCharCode(65 + optionIndex)} sebagai jawaban benar`}
                    aria-pressed={isCorrect}
                    title="Tandai sebagai jawaban benar"
                  >
                    {isCorrect ? <Check className="h-3.5 w-3.5" /> : String.fromCharCode(65 + optionIndex)}
                  </button>
                  <input
                    className="field py-1.5 text-[11.5px]"
                    value={option}
                    onChange={(event) => setOption(optionIndex, event.target.value)}
                    placeholder={`Pilihan ${String.fromCharCode(65 + optionIndex)}`}
                  />
                  <button
                    type="button"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[var(--text-muted)] transition hover:bg-[color-mix(in_srgb,var(--danger)_10%,transparent)] hover:text-[var(--danger)] disabled:opacity-25"
                    onClick={() => removeOption(optionIndex)}
                    disabled={options.length <= 2}
                    aria-label="Hapus pilihan"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            })}
          </div>
          <button
            type="button"
            className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium text-[var(--accent)] transition hover:gap-1.5 disabled:opacity-40"
            onClick={addOption}
            disabled={options.length >= 6}
          >
            <Plus className="h-3 w-3" />
            Tambah pilihan
          </button>
        </div>
      )}

      {isNumber && (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div>
            <label className="field-label text-[10px]" htmlFor={`correct-${question.id}`}>
              Jawaban benar
            </label>
            <input
              id={`correct-${question.id}`}
              className="field py-1.5 font-[var(--font-mono)] text-[11.5px]"
              value={question.correct_answer || ''}
              onChange={(event) => onChange({ correct_answer: event.target.value })}
              placeholder="Contoh: 5 atau 3,5"
            />
          </div>
          <div className="flex items-end">
            <p className="text-[9px] leading-relaxed text-[var(--text-muted)]">
              Toleransi penilaian ±1% atau 0,05. Jawaban siswa boleh memakai titik atau koma.
            </p>
          </div>
        </div>
      )}

      {isEssay && (
        <div className="mt-3">
          <label className="field-label text-[10px]" htmlFor={`sample-${question.id}`}>
            Contoh jawaban
            <span className="text-[8px] font-normal text-[var(--text-muted)]">opsional</span>
          </label>
          <textarea
            id={`sample-${question.id}`}
            className="field min-h-[58px] text-[11px]"
            value={question.correct_answer || ''}
            onChange={(event) => onChange({ correct_answer: event.target.value })}
            placeholder="Jawaban acuan untuk ditampilkan setelah siswa mengumpulkan…"
          />
        </div>
      )}

      <div className="mt-3">
        <label className="field-label text-[10px]" htmlFor={`explanation-${question.id}`}>
          Pembahasan / catatan
          <span className="text-[8px] font-normal text-[var(--text-muted)]">tampil setelah submit</span>
        </label>
        <textarea
          id={`explanation-${question.id}`}
          className="field min-h-[48px] text-[11px]"
          value={question.explanation || ''}
          onChange={(event) => onChange({ explanation: event.target.value })}
          placeholder="Jelaskan langkah atau alasan jawaban benar…"
        />
      </div>
    </div>
  )
}

function QuizPreview({ draft, linkedMaterial }) {
  return (
    <div className="preview-pane">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip chip-accent">
          <ClipboardCheck className="h-3 w-3" />
          Kuis
        </span>
        {linkedMaterial && <span className="chip">{linkedMaterial.title.split(':')[0]}</span>}
        <span className="chip">{draft.questions.length} soal</span>
      </div>
      <h2 className="h-display mt-3 text-[clamp(1.4rem,3vw,1.9rem)] text-[var(--text)]">
        {draft.title || 'Judul kuis'}
      </h2>
      <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-soft)]">
        {draft.description || 'Deskripsi kuis akan tampil di sini.'}
      </p>

      <div className="mt-5 grid gap-3">
        {draft.questions.map((question, index) => (
          <div key={question.id} className="rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_28%,transparent)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-wide text-[var(--text-muted)]">
                Soal {index + 1}
              </span>
              <span className="chip py-0.5 text-[8px]">{typeLabels[question.question_type]}</span>
            </div>
            <div className="q-prose mt-2 text-[12.5px] font-medium text-[var(--text)]">
              <Markdown>{question.question_text || '_Pertanyaan belum diisi._'}</Markdown>
            </div>

            {question.question_type === 'multiple_choice' && (
              <div className="mt-2.5 grid gap-1.5">
                {(question.options || []).map((option, optionIndex) => {
                  const isCorrect = optionIndex === Number(question.correct_answer)
                  return (
                    <div
                      key={optionIndex}
                      className={cn(
                        'flex items-start gap-2 rounded-lg border px-2.5 py-1.5 text-[11px]',
                        isCorrect
                          ? 'border-[color-mix(in_srgb,var(--success)_35%,transparent)] bg-[color-mix(in_srgb,var(--success)_7%,transparent)] text-[var(--text)]'
                          : 'border-[var(--border)] text-[var(--text-soft)]',
                      )}
                    >
                      <span className={cn('font-[var(--font-mono)] text-[9px] font-semibold', isCorrect ? 'text-[var(--success)]' : 'text-[var(--text-muted)]')}>
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      <span className="flex-1">{option || <span className="text-[var(--text-muted)]">(kosong)</span>}</span>
                      {isCorrect && <Check className="h-3 w-3 text-[var(--success)]" />}
                    </div>
                  )
                })}
              </div>
            )}

            {question.question_type === 'number' && (
              <p className="mt-2 font-[var(--font-mono)] text-[10px] text-[var(--success)]">
                Kunci: {question.correct_answer || '—'}
              </p>
            )}

            {question.question_type === 'essay' && question.correct_answer && (
              <p className="mt-2 text-[10px] leading-relaxed text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-soft)]">Contoh jawaban: </span>
                {question.correct_answer}
              </p>
            )}

            {question.explanation && (
              <p className="mt-2 rounded-lg bg-[var(--surface-2)] px-2.5 py-1.5 text-[10px] leading-relaxed text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent)]">Pembahasan: </span>
                {question.explanation}
              </p>
            )}
          </div>
        ))}
        {draft.questions.length === 0 && (
          <p className="rounded-xl border border-dashed border-[var(--border)] px-4 py-8 text-center text-[11px] text-[var(--text-muted)]">
            Belum ada soal untuk dipratinjau.
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-[9px] text-[var(--text-muted)]">
        <Sparkles className="h-3 w-3 text-[var(--accent)]" />
        Ini adalah tampilan pratinjau guru; siswa akan melihat formulir jawaban.
      </div>
    </div>
  )
}
