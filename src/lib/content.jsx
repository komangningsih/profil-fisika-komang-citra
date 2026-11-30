import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { initialMaterials, initialQuizzes, seedMeta } from '../data/seed'
import { estimateReadMinutes, slugify, uid } from './utils'
import { isSupabaseConfigured, supabase, supabaseErrorMessage } from './supabase'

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

function sortMaterials(materials) {
  return [...materials].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
}

function normaliseState(raw) {
  if (!raw || !Array.isArray(raw.materials)) return cloneSeed()
  return {
    materials: sortMaterials(
      raw.materials.map((m, index) => ({
        ...emptyMaterial,
        ...m,
        order: Number.isFinite(Number(m.order)) ? Number(m.order) : index + 1,
        read_minutes: Number(m.read_minutes) || estimateReadMinutes(m.content_markdown || ''),
      })),
    ),
    quizzes: Array.isArray(raw.quizzes)
      ? raw.quizzes.map((q) => ({
          ...emptyQuiz,
          ...q,
          questions: Array.isArray(q.questions) ? q.questions : [],
        }))
      : [],
    responses: Array.isArray(raw.responses) ? raw.responses : [],
    meta: raw.meta || { ...seedMeta },
  }
}

function loadLocalState() {
  if (typeof window === 'undefined') return cloneSeed()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneSeed()
    return normaliseState(JSON.parse(raw))
  } catch {
    return cloneSeed()
  }
}

/* ------------------------------------------------------------------
   Mapping antara bentuk data aplikasi dan kolom PostgreSQL Supabase
   ------------------------------------------------------------------ */

function rowToMaterial(row) {
  return {
    ...emptyMaterial,
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category || 'Mekanika',
    simulation_type: row.simulation_type || '',
    excerpt: row.excerpt || '',
    content_markdown: row.content_markdown || '',
    read_minutes:
      Number(row.read_minutes) || estimateReadMinutes(row.content_markdown || ''),
    order: Number(row.display_order ?? row.order ?? 99),
    created_at: row.created_at || '',
    updated_at: row.updated_at || '',
  }
}

function materialToRow(material) {
  return {
    id: material.id,
    title: material.title,
    slug: material.slug,
    category: material.category || 'Mekanika',
    simulation_type: material.simulation_type || null,
    excerpt: material.excerpt || '',
    content_markdown: material.content_markdown || '',
    read_minutes: Number(material.read_minutes) || 1,
    display_order: Number(material.order) || 99,
    created_at: material.created_at || new Date().toISOString(),
    updated_at: material.updated_at || new Date().toISOString(),
  }
}

function rowToQuiz(row) {
  return {
    ...emptyQuiz,
    id: row.id,
    material_id: row.material_id || '',
    title: row.title,
    description: row.description || '',
    questions: Array.isArray(row.questions) ? row.questions : [],
    created_at: row.created_at || '',
  }
}

function quizToRow(quiz) {
  return {
    id: quiz.id,
    material_id: quiz.material_id || null,
    title: quiz.title,
    description: quiz.description || '',
    questions: Array.isArray(quiz.questions) ? quiz.questions : [],
    created_at: quiz.created_at || new Date().toISOString(),
  }
}

function rowToResponse(row) {
  return {
    id: row.id,
    quiz_id: row.quiz_id || '',
    quiz_title: row.quiz_title || '',
    material_id: row.material_id || '',
    student_name: row.student_name || '',
    answers: row.answers || {},
    correct: Number(row.correct) || 0,
    total: Number(row.total) || 0,
    percent: Number(row.percent) || 0,
    submitted_at: row.submitted_at || '',
  }
}

function responseToRow(response) {
  return {
    id: response.id,
    quiz_id: response.quiz_id,
    quiz_title: response.quiz_title || '',
    material_id: response.material_id || null,
    student_name: response.student_name,
    answers: response.answers || {},
    correct: Number(response.correct) || 0,
    total: Number(response.total) || 0,
    percent: Number(response.percent) || 0,
    submitted_at: response.submitted_at || new Date().toISOString(),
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
  const [state, setState] = useState(() =>
    isSupabaseConfigured ? cloneSeed() : loadLocalState(),
  )
  const stateRef = useRef(state)
  const [status, setStatus] = useState(isSupabaseConfigured ? 'loading' : 'local')
  const [syncError, setSyncError] = useState('')
  const [needsSeed, setNeedsSeed] = useState(false)

  const commit = useCallback((next) => {
    stateRef.current = next
    setState(next)
  }, [])

  // Demo lokal tetap tersimpan di localStorage saat Supabase belum dikonfigurasi.
  useEffect(() => {
    if (isSupabaseConfigured) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* biarkan aplikasi tetap berjalan jika storage penuh/diblokir */
    }
  }, [state])

  const seedRemote = useCallback(async (materials, quizzes) => {
    if (!supabase) return
    if (materials.length > 0) {
      const { error } = await supabase
        .from('materials')
        .upsert(materials.map(materialToRow), { onConflict: 'id' })
      if (error) throw error
    }
    if (quizzes.length > 0) {
      const { error } = await supabase
        .from('quizzes')
        .upsert(quizzes.map(quizToRow), { onConflict: 'id' })
      if (error) throw error
    }
  }, [])

  const loadRemote = useCallback(async () => {
    if (!supabase) return
    setStatus('loading')
    setSyncError('')
    try {
      const [materialResult, quizResult, responseResult] = await Promise.all([
        supabase.from('materials').select('*').order('display_order', { ascending: true }),
        supabase.from('quizzes').select('*').order('created_at', { ascending: true }),
        supabase
          .from('responses')
          .select('*')
          .order('submitted_at', { ascending: false })
          .limit(500),
      ])

      const firstError = materialResult.error || quizResult.error || responseResult.error
      if (firstError) throw firstError

      const materials = (materialResult.data || []).map(rowToMaterial)
      const quizzes = (quizResult.data || []).map(rowToQuiz)
      const responses = responseResult.data || []

      if (materials.length === 0) {
        // Tabel masih kosong: tampilkan konten contoh sebagai pratinjau.
        setNeedsSeed(true)
        commit({
          ...cloneSeed(),
          responses: [],
          meta: { ...seedMeta, source: 'supabase-empty' },
        })
      } else {
        setNeedsSeed(false)
        commit({
          materials: sortMaterials(materials),
          quizzes,
          responses,
          meta: { ...seedMeta, source: 'supabase' },
        })
      }
      setStatus('ready')
    } catch (error) {
      setStatus('error')
      setSyncError(
        supabaseErrorMessage(
          error,
          'Gagal terhubung ke Supabase. Periksa URL, anon key, dan schema database.',
        ),
      )
      setNeedsSeed(false)
      commit({ ...cloneSeed(), meta: { ...seedMeta, source: 'fallback' } })
    }
  }, [commit])

  useEffect(() => {
    if (!supabase) return undefined
    loadRemote()
    const { data } = supabase.auth.onAuthStateChange(() => {
      loadRemote()
    })
    return () => data.subscription.unsubscribe()
  }, [loadRemote])

  const saveMaterial = useCallback(
    async (payload) => {
      const current = stateRef.current
      const exists = current.materials.some((m) => m.id === payload.id && payload.id)
      const id = exists ? payload.id : uid('mat')
      const slug = uniqueSlug(current.materials, payload.slug || payload.title, id)
      const now = new Date().toISOString()
      const record = {
        ...emptyMaterial,
        ...payload,
        id,
        slug,
        read_minutes: estimateReadMinutes(payload.content_markdown || ''),
        updated_at: now,
        created_at: exists
          ? current.materials.find((m) => m.id === id)?.created_at || now
          : now,
      }

      if (supabase) {
        try {
          if (needsSeed) await seedRemote(current.materials, current.quizzes)
          const { data, error } = await supabase
            .from('materials')
            .upsert(materialToRow(record), { onConflict: 'id' })
            .select()
            .single()
          if (error) throw error
          const saved = rowToMaterial(data)
          const materials = sortMaterials(
            exists
              ? current.materials.map((m) => (m.id === id ? saved : m))
              : [...current.materials, saved],
          )
          commit({
            ...current,
            materials,
            meta: { ...current.meta, source: 'supabase' },
          })
          setNeedsSeed(false)
          return saved
        } catch (error) {
          throw new Error(
            supabaseErrorMessage(error, 'Gagal menyimpan materi ke Supabase.'),
          )
        }
      }

      const materials = sortMaterials(
        exists
          ? current.materials.map((m) => (m.id === id ? record : m))
          : [...current.materials, record],
      )
      commit({ ...current, materials })
      return record
    },
    [commit, needsSeed, seedRemote],
  )

  const deleteMaterial = useCallback(
    async (id) => {
      const current = stateRef.current
      if (supabase) {
        try {
          const { error } = await supabase.from('materials').delete().eq('id', id)
          if (error) throw error
          commit({
            ...current,
            materials: current.materials.filter((m) => m.id !== id),
            quizzes: current.quizzes.map((q) =>
              q.material_id === id ? { ...q, material_id: '' } : q,
            ),
          })
          return
        } catch (error) {
          throw new Error(
            supabaseErrorMessage(error, 'Gagal menghapus materi dari Supabase.'),
          )
        }
      }

      commit({
        ...current,
        materials: current.materials.filter((m) => m.id !== id),
        quizzes: current.quizzes.map((q) =>
          q.material_id === id ? { ...q, material_id: '' } : q,
        ),
      })
    },
    [commit],
  )

  const saveQuiz = useCallback(
    async (payload) => {
      const current = stateRef.current
      const exists = current.quizzes.some((q) => q.id === payload.id && payload.id)
      const id = exists ? payload.id : uid('quiz')
      const now = new Date().toISOString()
      const record = {
        ...emptyQuiz,
        ...payload,
        id,
        material_id: payload.material_id || '',
        created_at: exists
          ? current.quizzes.find((q) => q.id === id)?.created_at || now
          : now,
      }

      if (supabase) {
        try {
          if (needsSeed) await seedRemote(current.materials, current.quizzes)
          const { data, error } = await supabase
            .from('quizzes')
            .upsert(quizToRow(record), { onConflict: 'id' })
            .select()
            .single()
          if (error) throw error
          const saved = rowToQuiz(data)
          const quizzes = exists
            ? current.quizzes.map((q) => (q.id === id ? saved : q))
            : [...current.quizzes, saved]
          commit({
            ...current,
            quizzes,
            meta: { ...current.meta, source: 'supabase' },
          })
          setNeedsSeed(false)
          return saved
        } catch (error) {
          throw new Error(
            supabaseErrorMessage(error, 'Gagal menyimpan kuis ke Supabase.'),
          )
        }
      }

      const quizzes = exists
        ? current.quizzes.map((q) => (q.id === id ? record : q))
        : [...current.quizzes, record]
      commit({ ...current, quizzes })
      return record
    },
    [commit, needsSeed, seedRemote],
  )

  const deleteQuiz = useCallback(
    async (id) => {
      const current = stateRef.current
      if (supabase) {
        try {
          const { error } = await supabase.from('quizzes').delete().eq('id', id)
          if (error) throw error
          commit({
            ...current,
            quizzes: current.quizzes.filter((q) => q.id !== id),
            responses: current.responses.filter((r) => r.quiz_id !== id),
          })
          return
        } catch (error) {
          throw new Error(
            supabaseErrorMessage(error, 'Gagal menghapus kuis dari Supabase.'),
          )
        }
      }

      commit({
        ...current,
        quizzes: current.quizzes.filter((q) => q.id !== id),
        responses: current.responses.filter((r) => r.quiz_id !== id),
      })
    },
    [commit],
  )

  const addResponse = useCallback(
    async (payload) => {
      const current = stateRef.current
      const record = {
        ...payload,
        id: uid('res'),
        submitted_at: new Date().toISOString(),
      }

      if (supabase) {
        if (needsSeed) {
          throw new Error(
            'Konten belum dipublikasikan ke database. Hubungi guru untuk memuat data contoh terlebih dahulu.',
          )
        }
        try {
          const { data, error } = await supabase
            .from('responses')
            .insert(responseToRow(record))
            .select()
            .single()
          if (error) throw error
          const saved = rowToResponse(data)
          commit({
            ...current,
            responses: [saved, ...current.responses].slice(0, 500),
          })
          return saved
        } catch (error) {
          throw new Error(
            supabaseErrorMessage(error, 'Gagal menyimpan jawaban ke Supabase.'),
          )
        }
      }

      commit({
        ...current,
        responses: [record, ...current.responses].slice(0, 500),
      })
      return record
    },
    [commit, needsSeed],
  )

  const clearResponses = useCallback(async () => {
    const current = stateRef.current
    if (supabase) {
      try {
        const { error } = await supabase.from('responses').delete().neq('id', '')
        if (error) throw error
      } catch (error) {
        throw new Error(
          supabaseErrorMessage(error, 'Gagal menghapus respons dari Supabase.'),
        )
      }
    }
    commit({ ...current, responses: [] })
  }, [commit])

  const resetContent = useCallback(async () => {
    const seed = cloneSeed()
    if (supabase) {
      try {
        await seedRemote(seed.materials, seed.quizzes)
        const { error } = await supabase.from('responses').delete().neq('id', '')
        if (error) throw error
        setNeedsSeed(false)
        setStatus('ready')
        setSyncError('')
        commit({
          ...seed,
          responses: [],
          meta: { ...seedMeta, source: 'supabase' },
        })
        return
      } catch (error) {
        throw new Error(
          supabaseErrorMessage(error, 'Gagal memuat data contoh ke Supabase.'),
        )
      }
    }
    commit(seed)
  }, [commit, seedRemote])

  const value = useMemo(
    () => ({
      materials: state.materials,
      quizzes: state.quizzes,
      responses: state.responses,
      status,
      syncError,
      needsSeed,
      isRemote: isSupabaseConfigured,
      reload: loadRemote,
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
    [
      state,
      status,
      syncError,
      needsSeed,
      loadRemote,
      saveMaterial,
      deleteMaterial,
      saveQuiz,
      deleteQuiz,
      addResponse,
      clearResponses,
      resetContent,
    ],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent harus dipakai di dalam ContentProvider')
  return ctx
}
