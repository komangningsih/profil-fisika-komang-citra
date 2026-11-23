import { Link } from 'react-router-dom'
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import Logo from './Logo'
import SocialIcon from './SocialIcon'
import { profile, site } from '../config'
import { useContent } from '../lib/content'

const quickLinks = [
  { to: '/profil', label: 'Profil guru' },
  { to: '/materi', label: 'Materi fisika' },
  { to: '/simulasi', label: 'Laboratorium virtual' },
  { to: '/kuis', label: 'Kuis & latihan' },
  { to: '/studio', label: 'Studio konten' },
]

export default function Footer() {
  const { materials } = useContent()
  const year = new Date().getFullYear()

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="shell py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link to="/" aria-label="Beranda">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-[var(--text-muted)]">
              Ruang belajar fisika yang menggabungkan cerita, eksperimen, dan simulasi. Dibuat untuk
              siswa SMA yang ingin melihat fisika bekerja, bukan sekadar menghafal rumus.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn h-9 w-9"
                aria-label="Instagram"
              >
                <SocialIcon name="instagram" className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn h-9 w-9"
                aria-label="YouTube"
              >
                <SocialIcon name="youtube" className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn h-9 w-9"
                aria-label="LinkedIn"
              >
                <SocialIcon name="linkedin" className="h-4 w-4" />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn h-9 w-9" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text)]">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer-link inline-flex items-center gap-1.5">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text)]">
              Materi populer
            </h3>
            <ul className="mt-4 space-y-2.5">
              {materials.slice(0, 3).map((material) => (
                <li key={material.id}>
                  <Link
                    to={`/materi/${material.slug}`}
                    className="footer-link inline-flex items-start gap-1.5 leading-snug"
                  >
                    {material.title.split(':')[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text)]">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-[var(--text-muted)]">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                {profile.location}
              </li>
            </ul>
            <Link to="/studio" className="btn btn-secondary btn-sm mt-4">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              Kelola konten
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="divider my-8" />

        <div className="flex flex-col gap-4 text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.fullName}. Dibuat untuk belajar fisika.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
              React · Vite · Tailwind · KaTeX
            </span>
            <span className="font-mono">v{site.version}</span>
            <button
              type="button"
              onClick={scrollTop}
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Ke atas
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
