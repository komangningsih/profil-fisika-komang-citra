import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { initialMaterials, initialQuizzes, seedMeta } from '../data/seed'
import { estimateReadMinutes, slugify, uid } from './utils'

const STORAGE_KEY = 'kcn.content.v1'
const ContentContext = createContext(null)

export const emptyMaterial = {
  id: '',
  title: '',
  slug: '',
  category: 'Mekanika',
  simulation_type: '',
  excerpt: '',
  content_markdown: '',
  created_at: '',
  updated_at: '',
  read_minutes: 1,
  order: 99,
}

export const emptyQuiz = {
  id: '',
  material_id: '',
  title: '',
  description: '',
  created_at: '',
  questions: [],
}

function cloneSeed() {
  return {
    materials: JSON.parse(JSON.stringify(initialMaterials)),
    quizzes: JSON.parse(JSON.stringify(initialQuizzes)),
    responses: [],
    meta: { ...seedMeta },
  }
}

function normaliseState(raw) {
  if (!raw || !Array.isArray(raw.materials)) return cloneSeed()
  return {
    materials: raw.materials.map((m, index) => ({
      ...emptyMaterial,
      ...m,
      order: Number.isFinite(Number(m.order)) ? Number(m.order) : index + 1,
      read_minutes: Number(m.read_minutes) || estimateReadMinutes(m.content_markdown || ''),
    })),
    quizzes: Array.isArray(raw.quizzes)
      ? raw.quizzes.map((q) => ({ ...emptyQuiz, ...q, questions: Array.isArray(q.questions) ? q.questions : [] }))
      : [],
    responses: Array.isArray(raw.responses) ? raw.responses : [],
    meta: raw.meta || { ...seedMeta },
  }
}

function loadState() {
  if (typeof window === 'undefined') return cloneSeed()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneSeed()
    return normaliseState(JSON.parse(raw))
  } catch {
    return cloneSeed()
  }
}

function uniqueSlug(materials, desired, id) {
  const base = slugify(desired) || 'materi-baru'
  let candidate = base
  let counter = 2
  while (materials.some((m) => m.slug === candidate && m.id !== id)) {
    candidate = `${base}-${counter}`
    counter += 1
  }
  return candidate
}

export function ContentProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* biarkan aplikasi tetap berjalan jika storage penuh/diblokir */
    }
  }, [state])

  const saveMaterial = useCallback((payload) => {
    const now = new Date().toISOString()
    let saved = null
    setState((prev) => {
      const exists = prev.materials.some((m) => m.id === payload.id && payload.id)
      const id = exists ? payload.id : uid('mat')
      const slug = uniqueSlug(prev.materials, payload.slug || payload.title, id)
      const read_minutes = estimateReadMinutes(payload.content_markdown || '')
      const record = {
        ...emptyMaterial,
        ...payload,
        id,
        slug,
        read_minutes,
        updated_at: now,
        created_at: exists ? prev.materials.find((m) => m.id === id)?.created_at || now : now,
      }
      saved = record
      const materials = exists
        ? prev.materials.map((m) => (m.id === id ? record : m))
        : [...prev.materials, record]
      materials.sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
      return { ...prev, materials }
    })
    return saved
  }, [])

  const deleteMaterial = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== id),
      quizzes: prev.quizzes.map((q) => (q.material_id === id ? { ...q, material_id: '' } : q)),
    }))
  }, [])

  const saveQuiz = useCallback((payload) => {
    const now = new Date().toISOString()
    let saved = null
    setState((prev) => {
      const exists = prev.quizzes.some((q) => q.id === payload.id && payload.id)
      const id = exists ? payload.id : uid('quiz')
      const record = {
        ...emptyQuiz,
        ...payload,
        id,
        created_at: exists ? prev.quizzes.find((q) => q.id === id)?.created_at || now : now,
      }
      saved = record
      const quizzes = exists
        ? prev.quizzes.map((q) => (q.id === id ? record : q))
        : [...prev.quizzes, record]
      return { ...prev, quizzes }
    })
    return saved
  }, [])

  const deleteQuiz = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      quizzes: prev.quizzes.filter((q) => q.id !== id),
      responses: prev.responses.filter((r) => r.quiz_id !== id),
    }))
  }, [])

  const addResponse = useCallback((payload) => {
    const record = {
      ...payload,
      id: uid('res'),
      submitted_at: new Date().toISOString(),
    }
    setState((prev) => ({
      ...prev,
      responses: [record, ...prev.responses].slice(0, 500),
    }))
    return record
  }, [])

  const clearResponses = useCallback(() => {
    setState((prev) => ({ ...prev, responses: [] }))
  }, [])

  const resetContent = useCallback(() => {
    setState(cloneSeed())
  }, [])

  const value = useMemo(
    () => ({
      materials: state.materials,
      quizzes: state.quizzes,
      responses: state.responses,
      saveMaterial,
      deleteMaterial,
      saveQuiz,
      deleteQuiz,
      addResponse,
      clearResponses,
      resetContent,
      getMaterialById: (id) => state.materials.find((m) => m.id === id),
      getMaterialBySlug: (slug) => state.materials.find((m) => m.slug === slug),
      getQuizById: (id) => state.quizzes.find((q) => q.id === id),
      getQuizzesForMaterial: (id) => state.quizzes.filter((q) => q.material_id === id),
    }),
    [state, saveMaterial, deleteMaterial, saveQuiz, deleteQuiz, addResponse, clearResponses, resetContent],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent harus dipakai di dalam ContentProvider')
  return ctx
}
