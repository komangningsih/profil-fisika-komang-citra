export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function slugify(text = '') {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function uid(prefix = 'id') {
  const random =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `${prefix}-${random}`
}

export function formatDate(value, withTime = false) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date)
}

export function formatNumber(value, digits = 1) {
  if (!Number.isFinite(value)) return '0'
  const rounded = Number(value.toFixed(digits))
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(rounded)
}

export function estimateReadMinutes(markdown = '') {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/[#>*_`~[\]()!-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 180))
}

export function excerptFromMarkdown(markdown = '', maxLength = 150) {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (plain.length <= maxLength) return plain
  return `${plain.slice(0, maxLength).trimEnd()}…`
}

export function normaliseNumber(value) {
  if (typeof value === 'number') return value
  const cleaned = String(value ?? '')
    .replace(/\s/g, '')
    .replace(',', '.')
  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : NaN
}

export function isQuizAnswerCorrect(question, answer) {
  if (question.question_type === 'essay') return null
  if (answer === undefined || answer === null || String(answer).trim() === '') return false
  if (question.question_type === 'multiple_choice') {
    return String(answer) === String(question.correct_answer)
  }
  const expected = normaliseNumber(question.correct_answer)
  const given = normaliseNumber(answer)
  if (!Number.isFinite(expected) || !Number.isFinite(given)) return false
  return Math.abs(expected - given) <= Math.max(0.05, Math.abs(expected) * 0.01)
}

export function scoreQuiz(quiz, answers) {
  const scorable = (quiz?.questions || []).filter((q) => q.question_type !== 'essay')
  const correct = scorable.filter((q) => isQuizAnswerCorrect(q, answers[q.id]) === true).length
  return {
    correct,
    total: scorable.length,
    percent: scorable.length ? Math.round((correct / scorable.length) * 100) : 0,
  }
}
