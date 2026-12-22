import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Quote,
  Send,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import { profile } from '../config'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SocialIcon from '../components/SocialIcon'
import { PortraitArt } from '../components/ProfileVisual'

const focusIcons = {
  trophy: Trophy,
  laptop: Laptop,
  book: BookOpen,
  users: Users,
  flask: FlaskConical,
}

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="shell pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Reveal>
                <span className="eyebrow">Profil</span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="h-display mt-4 text-[clamp(2.5rem,5.5vw,4rem)] text-[var(--text)]">
                  Halo, saya <span className="text-gradient">Citra</span>.
                  <br />
                  Saya belajar & membagikan fisika.
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="lede mt-5 max-w-xl text-[15px]">
                  {profile.tagline} Saya percaya setiap siswa bisa menikmati fisika ketika konsep
                  yang abstrak berubah menjadi sesuatu yang bisa dilihat, disentuh, dan dicoba.
                </p>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="chip">
                    <GraduationCap className="h-3 w-3 text-[var(--accent)]" />
                    {profile.role}
                  </span>
                  <span className="chip">
                    <MapPin className="h-3 w-3 text-[var(--accent)]" />
                    {profile.location}
                  </span>
                  <span className="chip">
                    <CalendarDays className="h-3 w-3 text-[var(--accent)]" />
                    Semester 5 · Universitas Nurul Huda
                  </span>
                </div>
              </Reveal>

              <Reveal delay={4}>
                <div className="mt-7 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() =>
                      document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    <Mail className="h-4 w-4" />
                    Hubungi saya
                  </button>
                  <Link to="/materi" className="btn btn-secondary">
                    <BookOpen className="h-4 w-4 text-[var(--accent)]" />
                    Lihat materi
                  </Link>
                  <div className="flex items-center gap-1.5">
                    {[
                      { href: profile.socials.instagram, name: 'instagram', label: 'Instagram' },
                      { href: profile.socials.whatsapp, name: 'whatsapp', label: 'WhatsApp' },
                      { href: profile.socials.email, name: 'email', label: 'Email' },
                    ].map((social) => {
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-btn"
                          aria-label={social.label}
                        >
                          <SocialIcon name={social.name} className="h-4 w-4" />
                        </a>
                      )
                    })}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={4}>
                <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-[var(--border)] pt-6">
                  {profile.stats.slice(0, 3).map((stat) => (
                    <div key={stat.label}>
                      <p className="font-[var(--font-display)] text-2xl font-bold text-[var(--text)]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-[var(--text-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="relative mx-auto max-w-[400px] lg:ml-auto">
                <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_55%,transparent)] p-3 backdrop-blur-md sm:block">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                  <p className="mt-2 text-[9px] font-semibold leading-tight text-[var(--text)]">
                    S1 Pendidikan Fisika
                  </p>
                  <p className="text-[8px] text-[var(--text-muted)]">2012 — 2016</p>
                </div>
                <div className="absolute -right-4 bottom-28 hidden h-20 w-24 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_55%,transparent)] p-3 backdrop-blur-md sm:block">
                  <Sparkles className="h-4 w-4 text-[var(--accent-2)]" />
                  <p className="mt-1.5 text-[9px] font-semibold leading-tight text-[var(--text)]">
                    Physics educator
                  </p>
                  <p className="text-[8px] text-[var(--text-muted)]">sejak 2016</p>
                </div>

                <div className="portrait-card">
                  <div className="portrait-frame">
                    <PortraitArt animate={false} />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 backdrop-blur-md">
                      <p className="font-[var(--font-display)] text-[13px] font-semibold text-white">
                        {profile.fullName}
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-[0.15em] text-white/65">
                        {profile.role}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-[9px] text-[var(--text-muted)]">
                  {profile.tagline}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <Reveal>
              <span className="eyebrow">Tentang saya</span>
              <h2 className="h-section mt-3 text-[var(--text)]">
                Belajar fisika berarti menemukan jawabannya sendiri.
              </h2>
              <div className="mt-5 space-y-4 text-[13.5px] leading-[1.85] text-[var(--text-soft)]">
                <p>
                  Nama saya {profile.name}, mahasiswa Pendidikan Fisika semester 5 di Universitas
                  Nurul Huda. Saya percaya cara terbaik memahami fisika bukan dengan menghafal,
                  melainkan dengan bertanya, mencoba, dan menemukan jawabannya sendiri.
                </p>
                <p>
                  Perjalanan kuliah mengajarkan saya bahwa ketelitian matematis dan empati harus
                  berjalan bersama: tidak semua orang belajar dengan cara yang sama. Karena itu,
                  saya menggabungkan cerita, visual, eksperimen sederhana, dan teknologi untuk
                  membuka banyak pintu menuju konsep yang sama.
                </p>
                <p>
                  Portal ini adalah salah satu cara saya memperluas ruang kelas. Di sini, materi
                  Hukum Newton tidak hanya ditulis, tetapi bisa digeser, dijalankan, dijeda, dan
                  diulang sesuka hati. Saya berharap kamu merasakan hal yang sama seperti siswa di
                  kelas: fisika itu masuk akal, dan menyenangkan untuk dipahami.
                </p>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="card p-6">
                <div className="flex items-center gap-2">
                  <Quote className="h-4 w-4 text-[var(--accent)]" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Sekilas
                  </p>
                </div>
                <div className="mt-5 grid gap-4">
                  {[
                    { icon: GraduationCap, label: 'Pendidikan', value: 'S1 Pendidikan Fisika — Universitas Nurul Huda, semester 5' },
                    { icon: BookOpen, label: 'Fokus', value: 'Mekanika & literasi sains' },
                    { icon: MapPin, label: 'Lokasi', value: profile.location },
                    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
                  ].map((fact) => {
                    const Icon = fact.icon
                    const content = (
                      <>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                            {fact.label}
                          </span>
                          <span className="block truncate text-[12px] font-medium text-[var(--text)]">
                            {fact.value}
                          </span>
                        </span>
                      </>
                    )
                    return fact.href ? (
                      <a key={fact.label} href={fact.href} className="flex items-center gap-3 rounded-xl p-1 transition hover:bg-[var(--surface-2)]">
                        {content}
                      </a>
                    ) : (
                      <div key={fact.label} className="flex items-center gap-3">
                        {content}
                      </div>
                    )
                  })}
                </div>
                <div className="my-5 divider" />
                <div className="flex items-center gap-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                  {profile.availability}
                </div>
                <Link to="/materi/hukum-i-newton" className="btn btn-secondary btn-sm mt-5 w-full">
                  Mulai dari Hukum I Newton
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Filosofi belajar"
              title="Tiga prinsip yang saya bawa ke setiap kelas."
              description="Bukan sekadar metode, tetapi cara memandang proses belajar fisika."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {profile.philosophy.map((item, index) => (
              <Reveal key={item.title} delay={index + 1}>
                <div className="card card-hover relative h-full overflow-hidden p-6">
                  <span className="font-[var(--font-mono)] text-[10px] text-[var(--accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="h-card mt-4 text-[16px] text-[var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                    {item.text}
                  </p>
                  <div className="mt-5 h-px w-10 bg-gradient-to-r from-[var(--accent)] to-transparent" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <span className="eyebrow">Rekam jejak</span>
              <h2 className="h-section mt-3 text-[var(--text)]">Perjalanan belajar.</h2>
              <p className="lede mt-4 max-w-md text-[14px]">
                Dari bangku kuliah hingga membangun media pembelajaran digital — setiap tahap
                membentuk cara saya memahami fisika.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip chip-accent">
                  <GraduationCap className="h-3 w-3" />
                  Semester 5
                </span>
                <span className="chip chip-accent">
                  <Laptop className="h-3 w-3" />
                  Media ajar digital
                </span>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="timeline">
                {profile.timeline.map((item) => (
                  <div key={item.period} className="timeline-item">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[var(--font-mono)] text-[10px] font-medium text-[var(--accent)]">
                        {item.period}
                      </span>
                      <span className="chip py-0.5 text-[9px]">{item.tag}</span>
                    </div>
                    <h3 className="h-card mt-1.5 text-[15px] text-[var(--text)]">{item.title}</h3>
                    <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Area fokus"
              title="Hal-hal yang saya rawat di sela kuliah."
              description="Belajar fisika tidak berhenti di ruang kuliah. Ada ruang untuk eksperimen, literasi, dan membangun media pembelajaran."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.focusAreas.map((area, index) => {
              const Icon = focusIcons[area.icon] || Sparkles
              return (
                <Reveal key={area.title} delay={index + 1}>
                  <div className="card card-hover h-full p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_20%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="h-card mt-4 text-[14px] text-[var(--text)]">{area.title}</h3>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                      {area.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Pertanyaan materi', message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setError('')
    setSent(false)
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Nama, email, dan pesan wajib diisi.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Format email belum benar.')
      return
    }
    const subject = encodeURIComponent(`[Website Fisika] ${form.topic} — ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setError('')
  }

  return (
    <section id="kontak" className="section-tight scroll-mt-24 pb-16 md:pb-20">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="card relative h-full overflow-hidden p-7 md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_65%)] blur-2xl" />
              <span className="eyebrow">Kontak</span>
              <h2 className="h-section mt-3 text-[var(--text)]">Mari berbincang.</h2>
              <p className="lede mt-3 text-[13px]">
                Saya senang menerima pertanyaan seputar materi, ide kolaborasi belajar, atau saran
                untuk mengembangkan media pembelajaran fisika.
              </p>

              <div className="mt-6 grid gap-3">
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] p-3 transition hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-[var(--success)]">
                    <SocialIcon name="whatsapp" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      WhatsApp
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text)]">
                      0877-4958-2469
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>

                <a
                  href={profile.socials.email}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] p-3 transition hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Email
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text)]">
                      {profile.email}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>

                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] p-3 transition hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent-2)_10%,transparent)] text-[var(--accent-2)]">
                    <SocialIcon name="instagram" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Instagram
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text)]">
                      @ngskm.citraaaa
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-solid)_30%,transparent)] p-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--warning)_10%,transparent)] text-[var(--warning)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Lokasi
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text)]">
                      {profile.location}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2">
                {[
                  { href: profile.socials.instagram, name: 'instagram', label: 'Instagram' },
                  { href: profile.socials.whatsapp, name: 'whatsapp', label: 'WhatsApp' },
                  { href: profile.socials.email, name: 'email', label: 'Email' },
                ].map((social) => {
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn h-9 w-9"
                      aria-label={social.label}
                    >
                      <SocialIcon name={social.name} className="h-3.5 w-3.5" />
                    </a>
                  )
                })}
                <span className="ml-2 text-[9px] text-[var(--text-muted)]">
                  Balasan dalam 1–2 hari kerja
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <form onSubmit={submit} className="card p-7 md:p-8">
              <div className="flex items-center gap-2">
                <Send className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--text)]">
                  Kirim pesan
                </h3>
              </div>
              <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                Pesan akan dibuka melalui aplikasi email di perangkatmu.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="contact-name">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    className="field"
                    placeholder="Nama lengkap"
                    value={form.name}
                    onChange={update('name')}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="field"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="field-label" htmlFor="contact-topic">
                  Topik
                </label>
                <select id="contact-topic" className="field" value={form.topic} onChange={update('topic')}>
                  <option>Pertanyaan materi</option>
                  <option>Kolaborasi pembelajaran</option>
                  <option>Undangan berbagi praktik</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div className="mt-4">
                <label className="field-label" htmlFor="contact-message">
                  Pesan
                  <span className="text-[10px] font-normal text-[var(--text-muted)]">
                    {form.message.length}/800
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  className="field min-h-[120px]"
                  placeholder="Tulis pertanyaan atau idemu…"
                  value={form.message}
                  onChange={update('message')}
                  maxLength={800}
                />
              </div>

              {error && <div className="alert-error mt-4">{error}</div>}
              {sent && (
                <div className="alert-success mt-4 flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Aplikasi email sedang dibuka. Jika tidak terbuka, kirim langsung ke{' '}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>
                    .
                  </span>
                </div>
              )}

              <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Kirim pesan
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
