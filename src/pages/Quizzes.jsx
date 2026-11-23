import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ListChecks,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import { useContent } from '../lib/content'
import Reveal from '../components/Reveal'
import { formatDate } from '../lib/utils'

const typeLabels = {
  multiple_choice: 'Pilihan ganda',
  number: 'Isian singkat',
  essay: 'Uraian',
}

export default function Quizzes() {
  const { quizzes, responses, getMaterialById } = useContent()
  const totalQuestions = quizzes.reduce((total, quiz) => total + quiz.questions.length, 0)
  const autoScored = quizzes.reduce(
    (total, quiz) => total + quiz.questions.filter((question) => question.question_type !== 'essay').length,
    0,
  )

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-10 pt-12 md:pt-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <Reveal>
              <span className="eyebrow">Kuis & latihan</span>
              <h1 className="h-display mt-4 max-w-2xl text-[clamp(2.3rem,5vw,3.6rem)] text-[var(--text)]">
                Uji pemahaman,
                <br />
                <span className="text-gradient">bukan sekadar ingatan.</span>
              </h1>
              <p className="lede mt-4 max-w-2xl text-[14px]">
                Kerjakan latihan dengan penilaian otomatis, lihat pembahasan tiap soal, dan ulangi
                kapan saja. Tidak ada batas percobaan — kesalahan adalah bagian dari belajar.
              </p>
            </Reveal>

            <Reveal delay={1}>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { icon: ClipboardCheck, value: quizzes.length, label: 'Kuis' },
                  { icon: ListChecks, value: totalQuestions, label: 'Soal' },
                  { icon: CheckCircle2, value: autoScored, label: 'Otomatis' },
                ].map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.label}
                      className="min-w-[84px] rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] px-4 py-3 text-center backdrop-blur"
                    >
                      <Icon className="mx-auto h-4 w-4 text-[var(--accent)]" />
                      <p className="mt-2 font-[var(--font-display)] text-xl font-bold leading-none text-[var(--text)]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-16 md:pb-20">
        {quizzes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {quizzes.map((quiz, index) => {
              const material = getMaterialById(quiz.material_id)
              const types = Array.from(new Set(quiz.questions.map((question) => question.question_type)))
              const quizResponses = responses.filter((response) => response.quiz_id === quiz.id)
              const lastResponse = quizResponses[0]
              return (
                <Reveal key={quiz.id} delay={index + 1}>
                  <Link
                    to={`/kuis/${quiz.id}`}
                    className="card card-hover group relative flex h-full flex-col overflow-hidden p-6 md:p-7"
                  >
                    <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_68%)] blur-2xl" />
                    <div className="relative flex items-start justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                        <ClipboardCheck className="h-5 w-5" />
                      </span>
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition group-hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] group-hover:text-[var(--accent)]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h2 className="h-card relative mt-5 text-[18px] text-[var(--text)] transition group-hover:text-[var(--accent)]">
                      {quiz.title}
                    </h2>
                    <p className="relative mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                      {quiz.description || 'Latihan untuk memperkuat pemahaman konsep.'}
                    </p>

                    <div className="relative mt-4 flex flex-wrap gap-1.5">
                      {types.map((type) => (
                        <span key={type} className="chip">
                          {typeLabels[type] || type}
                        </span>
                      ))}
                      <span className="chip chip-accent">
                        <Clock className="h-3 w-3" />± {Math.max(3, quiz.questions.length * 2)} menit
                      </span>
                    </div>

                    <div className="relative mt-auto border-t border-[var(--border)] pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <ListChecks className="h-3 w-3" />
                          {quiz.questions.length} soal
                        </span>
                        {material ? (
                          <span className="max-w-[60%] truncate">
                            Materi: {material.title.split(':')[0]}
                          </span>
                        ) : (
                          <span>Kuis mandiri</span>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
                          <Users className="h-3 w-3" />
                          {quizResponses.length > 0
                            ? `${quizResponses.length} respons · terakhir ${formatDate(lastResponse.submitted_at)}`
                            : 'Belum ada respons'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)] transition group-hover:gap-2.5">
                          Mulai
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <div className="card px-6 py-14 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-muted)]">
              <ClipboardCheck className="h-6 w-6" />
            </span>
            <h2 className="h-card mt-4 text-lg text-[var(--text)]">Belum ada kuis.</h2>
            <p className="mt-1 text-[12px] text-[var(--text-muted)]">
              Guru dapat membuat kuis baru melalui studio konten.
            </p>
            <Link to="/studio" className="btn btn-secondary btn-sm mt-5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              Buka studio
            </Link>
          </div>
        )}

        <Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                title: 'Penilaian otomatis',
                text: 'Pilihan ganda dan isian singkat langsung dinilai, lengkap dengan pembahasan.',
              },
              {
                icon: Trophy,
                title: 'Ulangi tanpa batas',
                text: 'Coba lagi setelah membaca materi. Fokus pada proses, bukan nilai sekali jadi.',
              },
              {
                icon: Sparkles,
                title: 'Uraian tetap direkam',
                text: 'Jawaban uraian disimpan dan ditampilkan bersama contoh jawaban untuk refleksi.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_22%,transparent)] p-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-semibold text-[var(--text)]">{item.title}</p>
                    <p className="mt-0.5 text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>
    </>
  )
}
