import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Home,
  Menu,
  Moon,
  Palette,
  Sparkles,
  Sun,
  UserRound,
  X,
} from 'lucide-react'
import Logo from './Logo'
import ThemePanel from './ThemePanel'
import { useTheme } from '../lib/theme'
import { cn } from '../lib/utils'

const navItems = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/profil', label: 'Profil', icon: UserRound },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/simulasi', label: 'Lab Virtual', icon: FlaskConical },
  { to: '/kuis', label: 'Kuis', icon: ClipboardCheck },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const themeRef = useRef(null)
  const location = useLocation()
  const { mode, toggleMode } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setThemeOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!themeOpen) return undefined
    const onPointerDown = (event) => {
      if (themeRef.current && !themeRef.current.contains(event.target)) setThemeOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setThemeOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [themeOpen])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <>
      <header className={cn('nav-shell', scrolled && 'is-scrolled')}>
        <div className="shell flex h-[70px] items-center justify-between gap-4">
          <Link to="/" aria-label="Fisika by Komang Citra — beranda" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => cn('nav-link', isActive && 'active')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/studio"
              className="btn btn-secondary btn-sm nav-studio-link"
              title="Studio konten untuk guru"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              Studio
            </Link>

            <div className="relative" ref={themeRef}>
              <button
                type="button"
                className="icon-btn relative"
                onClick={() => setThemeOpen((prev) => !prev)}
                aria-label="Pengaturan tema dan latar"
                aria-expanded={themeOpen}
                aria-haspopup="dialog"
              >
                <Palette className="h-[17px] w-[17px]" />
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-[var(--bg)] bg-[var(--accent)]" />
              </button>
              {themeOpen && (
                <div className="theme-pop" role="dialog" aria-label="Pengaturan tampilan">
                  <ThemePanel />
                </div>
              )}
            </div>

            <button
              type="button"
              className="icon-btn nav-mode-toggle"
              onClick={toggleMode}
              aria-label={mode === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={mode === 'dark' ? 'Mode terang' : 'Mode gelap'}
            >
              {mode === 'dark' ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
            </button>

            <button
              type="button"
              className="icon-btn nav-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <button
            type="button"
            className="mobile-drawer-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup menu"
          />
          <div className="mobile-drawer-panel">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <Logo />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="divider my-2" />

            <nav className="mt-3 grid gap-1" aria-label="Navigasi seluler">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => cn('mobile-nav-link', isActive && 'active')}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-[18px] w-[18px]" />
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </NavLink>
                )
              })}
              <NavLink
                to="/studio"
                className={({ isActive }) => cn('mobile-nav-link', isActive && 'active')}
              >
                <span className="flex items-center gap-3">
                  <Sparkles className="h-[18px] w-[18px]" />
                  Studio Konten
                </span>
                <span className="chip chip-accent">Admin</span>
              </NavLink>
            </nav>

            <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Tema cepat
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'cosmic', className: 'swatch-cosmic' },
                    { id: 'lab', className: 'swatch-lab' },
                    { id: 'aurora', className: 'swatch-aurora' },
                  ].map((bg) => (
                    <QuickBackground key={bg.id} id={bg.id} className={bg.className} />
                  ))}
                </div>
                <div className="theme-segment w-[130px]">
                  <QuickMode id="dark" label="Gelap" />
                  <QuickMode id="light" label="Terang" />
                </div>
              </div>
            </div>

            <Link to="/materi/hukum-ii-newton" className="btn btn-primary mt-4 w-full">
              Mulai dari Hukum II Newton
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

function QuickMode({ id, label }) {
  const { mode, setMode } = useTheme()
  return (
    <button
      type="button"
      onClick={() => setMode(id)}
      className={cn(mode === id && 'active')}
      aria-pressed={mode === id}
    >
      {id === 'dark' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
      {label}
    </button>
  )
}

function QuickBackground({ id, className }) {
  const { background, setBackground } = useTheme()
  const active = background === id
  return (
    <button
      type="button"
      onClick={() => setBackground(id)}
      className={cn(
        'h-7 w-7 rounded-full border transition',
        className,
        active
          ? 'border-[var(--accent)] ring-2 ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]'
          : 'border-[var(--border-strong)]',
      )}
      aria-label={`Gunakan latar ${id}`}
      aria-pressed={active}
    />
  )
}
