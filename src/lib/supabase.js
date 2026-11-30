import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        // HashRouter memakai hash untuk rute, jadi jangan biarkan Supabase
        // membaca token dari URL.
        detectSessionInUrl: false,
      },
    })
  : null

export function supabaseErrorMessage(error, fallback = 'Terjadi kesalahan pada Supabase.') {
  if (!error) return fallback
  return error.message || error.error_description || fallback
}
