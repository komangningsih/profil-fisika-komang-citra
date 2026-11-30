import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase, supabaseErrorMessage } from './supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  const loadProfile = useCallback(async (user) => {
    if (!supabase || !user) {
      setProfile(null)
      return
    }
    const { data, error: profileError } = await supabase
      .from('profiles')
      .select('id, email, full_name, role')
      .eq('id', user.id)
      .maybeSingle()

    if (profileError) {
      setError(supabaseErrorMessage(profileError, 'Gagal membaca profil guru.'))
      setProfile(null)
      return
    }
    setProfile(data || { id: user.id, email: user.email, role: 'student' })
  }, [])

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return undefined
    }

    let active = true
    const { data } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!active) return
      setSession(nextSession)
      await loadProfile(nextSession?.user)
      if (active) setLoading(false)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [loadProfile])

  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase belum dikonfigurasi.')
    setError('')
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (signInError) {
      const message = supabaseErrorMessage(signInError, 'Gagal masuk.')
      setError(message)
      throw new Error(message)
    }
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) return
    setError('')
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) setError(supabaseErrorMessage(signOutError, 'Gagal keluar.'))
  }, [])

  const value = useMemo(
    () => ({
      session,
      user: session?.user || null,
      profile,
      loading,
      error,
      isTeacher: profile?.role === 'teacher',
      isRemote: isSupabaseConfigured,
      signIn,
      signOut,
    }),
    [session, profile, loading, error, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return context
}
