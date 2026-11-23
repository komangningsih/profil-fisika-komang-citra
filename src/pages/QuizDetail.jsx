import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ListChecks,
  PenLine,
  ShieldCheck,
} from 'lucide-react'
import { useContent } from '../lib/content'
import QuizRunner from '../components/QuizRunner'

export default function QuizDetail() {
  const { id } = useParams()
  const { getQuizById, getMaterialById } = useContent()
  const quiz = getQuizById(id)
  const material = quiz ? getMaterialById(quiz.material_id) : null

  if (!quiz) {
    return (
      <div className="shell py-24">
        <div className="card mx-auto max-w-lg px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
            <ClipboardCheck className="h-6 w-6" />
          </span>
          <h1 className="h-card mt-4 text-xl text-[var(--text)]">Kuis tidak ditemukan.</h1>
          <p className="mt-2 text-[12px] text-[var(--text-muted)]">
            Kuis mungkin sudah dihapus atau tautannya berubah.
          </p>
          <Link to="/kuis" className="btn btn-primary btn-sm mt-6">
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke daftar kuis
          </Link>
        </div>
      </div>
    )
  }

  const autoScored = quiz.questions.filter((question) => question.question_type !== 'essay').length
  const essays = quiz.questions.length - autoScored

  return (
    <div className="shell pb-16 pt-8">
      <nav className="flex flex-wrap items-center gap-1.5 text-[10px] text-[var(--text-muted)]" aria-label="Breadcrumb">
        <Link to="/kuis" className="transition hover:text-[var(--accent)]">
          Kuis
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="max-w-[220px] truncate text-[var(--text-soft)]">{quiz.title}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-accent">
            <ClipboardCheck className="h-3 w-3" />
            Kuis interaktif
          </span>
          <span className="chip">{quiz.questions.length} soal</span>
          {autoScored > 0 && (
            <span className="chip">
              <CheckCircle2 className="h-3 w-3 text-[var(--success)]" />
              {autoScored} dinilai otomatis
            </span>
          )}
          {essays > 0 && (
            <span className="chip">
              <PenLine className="h-3 w-3" />
              {essays} uraian
            </span>
          )}
        </div>
        <h1 className="h-display mt-4 text-[clamp(2rem,4.4vw,3rem)] text-[var(--text)]">
          {quiz.title}
        </h1>
        {quiz.description && <p className="lede mt-3 text-[14px]">{quiz.description}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
          {material ? (
            <Link
              to={`/materi/${material.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_28%,transparent)] px-3 py-2 text-[11px] font-medium text-[var(--text-soft)] transition hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:text-[var(--accent)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
              Baca materi: {material.title.split(':')[0]}
              <ArrowRight className="h-3 w-3" />
            </Link>
          ) : (
            <span className="text-[10px] text-[var(--text-muted)]">Kuis mandiri tanpa materi terkait.</span>
          )}
          <span className="inline-flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--success)]" />
            Jawaban hanya tersimpan di browser perangkat ini
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
            <ListChecks className="h-3.5 w-3.5" />
            Tidak ada batas waktu
          </span>
        </div>
      </header>

      <div className="mt-8">
        {quiz.questions.length > 0 ? (
          <QuizRunner key={quiz.id} quiz={quiz} material={material} />
        ) : (
          <div className="card px-6 py-14 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
              <ClipboardCheck className="h-6 w-6" />
            </span>
            <h2 className="h-card mt-4 text-lg text-[var(--text)]">Kuis ini belum memiliki soal.</h2>
            <p className="mt-1 text-[12px] text-[var(--text-muted)]">
              Guru dapat menambahkan soal melalui studio konten.
            </p>
            <Link to="/kuis" className="btn btn-secondary btn-sm mt-5">
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
