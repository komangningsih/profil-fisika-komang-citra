import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft, Compass, Home, SearchX } from 'lucide-react'
import { ThemeProvider } from './lib/theme'
import { AuthProvider } from './lib/auth'
import { ContentProvider } from './lib/content'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Materials = lazy(() => import('./pages/Materials'))
const MaterialDetail = lazy(() => import('./pages/MaterialDetail'))
const Simulation = lazy(() => import('./pages/Simulation'))
const Quizzes = lazy(() => import('./pages/Quizzes'))
const QuizDetail = lazy(() => import('./pages/QuizDetail'))
const Studio = lazy(() => import('./pages/Studio'))

const titles = [
  { test: (path) => path === '/', title: 'Fisika by Komang Citra — Profil & Portal Belajar' },
  { test: (path) => path === '/profil', title: 'Profil Guru — Fisika by Komang Citra' },
  { test: (path) => path.startsWith('/materi'), title: 'Materi Hukum Newton — Fisika by Komang Citra' },
  { test: (path) => path === '/simulasi', title: 'Lab Virtual — Fisika by Komang Citra' },
  { test: (path) => path.startsWith('/kuis'), title: 'Kuis Fisika — Fisika by Komang Citra' },
  { test: (path) => path === '/studio', title: 'Studio Konten — Fisika by Komang Citra' },
]

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const match = titles.find((entry) => entry.test(pathname))
    document.title = match?.title || 'Fisika by Komang Citra'
  }, [pathname])

  return null
}

function RouteLoader() {
  return (
    <div
      className="shell flex min-h-[62vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-3 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border-strong)] border-t-[var(--accent)]" />
        Memuat halaman
      </span>
    </div>
  )
}

function NotFound() {
  return (
    <div className="shell py-20 md:py-28">
      <div className="card relative mx-auto max-w-xl overflow-hidden px-6 py-14 text-center">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_68%)] blur-2xl" />
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]">
          <SearchX className="h-7 w-7" />
        </span>
        <p className="mt-5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Error 404
        </p>
        <h1 className="h-display mt-2 text-[clamp(1.8rem,4vw,2.5rem)] text-[var(--text)]">
          Halaman ini tidak ada.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[12.5px] leading-relaxed text-[var(--text-muted)]">
          Mungkin tautannya berubah, atau kamu mengetik alamat yang belum tersedia. Mari kembali ke
          jalur belajar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to="/" className="btn btn-primary btn-sm">
            <Home className="h-3.5 w-3.5" />
            Beranda
          </Link>
          <Link to="/materi" className="btn btn-secondary btn-sm">
            <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
            Jelajahi materi
          </Link>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ContentProvider>
        <HashRouter>
          <RouteEffects />
          <Background />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<RouteLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/profil" element={<About />} />
                  <Route path="/materi" element={<Materials />} />
                  <Route path="/materi/:slug" element={<MaterialDetail />} />
                  <Route path="/simulasi" element={<Simulation />} />
                  <Route path="/kuis" element={<Quizzes />} />
                  <Route path="/kuis/:id" element={<QuizDetail />} />
                  <Route path="/studio" element={<Studio />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </HashRouter>
      </ContentProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
