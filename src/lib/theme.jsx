import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'kcn.theme.v1'
const ThemeContext = createContext(null)

const VALID_MODES = ['dark', 'light']
const VALID_BACKGROUNDS = ['cosmic', 'lab', 'aurora']

function readStoredTheme() {
  if (typeof window === 'undefined') return { mode: 'dark', background: 'cosmic' }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { mode: 'dark', background: 'cosmic' }
    const parsed = JSON.parse(raw)
    return {
      mode: VALID_MODES.includes(parsed?.mode) ? parsed.mode : 'dark',
      background: VALID_BACKGROUNDS.includes(parsed?.background) ? parsed.background : 'cosmic',
    }
  } catch {
    return { mode: 'dark', background: 'cosmic' }
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readStoredTheme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.mode = theme.mode
    root.dataset.bg = theme.background
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme))
    } catch {
      /* storage bisa diblokir oleh browser */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme.mode === 'dark' ? (theme.background === 'lab' ? '#070c10' : theme.background === 'aurora' ? '#04101f' : '#05091a') : '#eef3ff')
    }
  }, [theme])

  const value = useMemo(
    () => ({
      mode: theme.mode,
      background: theme.background,
      setMode: (mode) => {
        if (VALID_MODES.includes(mode)) setTheme((prev) => ({ ...prev, mode }))
      },
      setBackground: (background) => {
        if (VALID_BACKGROUNDS.includes(background)) setTheme((prev) => ({ ...prev, background }))
      },
      toggleMode: () =>
        setTheme((prev) => ({ ...prev, mode: prev.mode === 'dark' ? 'light' : 'dark' })),
      resetTheme: () => setTheme({ mode: 'dark', background: 'cosmic' }),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme harus dipakai di dalam ThemeProvider')
  return ctx
}
