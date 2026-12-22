import { useState } from 'react'
import {
  Atom,
  Droplets,
  ExternalLink,
  Eye,
  Flame,
  Magnet,
  Orbit,
  Radiation,
  RotateCw,
  Waves,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { cn } from '../lib/utils'

// URL embed resmi PhET (build _all = otomatis mengikuti bahasa browser bila tersedia).
const phetUrl = (simId) => `https://phet.colorado.edu/sims/html/${simId}/latest/${simId}_all.html`

const categories = [
  {
    id: 'mekanika',
    label: 'Mekanika & Hukum Newton',
    icon: Atom,
    sims: [
      {
        id: 'forces-and-motion-basics',
        title: 'Gaya & Gerak: Dasar',
        desc: 'Tarik balok dengan resultan gaya, gesekan, dan amati Hukum II Newton secara langsung.',
      },
      {
        id: 'forces-and-motion',
        title: 'Gaya & Gerak',
        desc: 'Grafik posisi–kecepatan–percepatan pada balok dan peti, dengan atau tanpa gesekan.',
      },
      {
        id: 'gravity-force-lab-basics',
        title: 'Gaya Gravitasi: Dasar',
        desc: 'Selidiki gaya tarik antara dua benda bermassa dan hubungannya dengan jarak.',
      },
      {
        id: 'projectile-motion',
        title: 'Gerak Parabola',
        desc: 'Lempar benda dengan sudut, kecepatan awal, massa, dan hambatan udara yang bisa diatur.',
      },
      {
        id: 'masses-and-springs-basics',
        title: 'Massa & Pegas',
        desc: 'Gantung massa pada pegas, atur kekakuan, dan amati periode ayunan harmonik.',
      },
      {
        id: 'friction',
        title: 'Gesekan Makroskopik',
        desc: 'Gosokkan dua permukaan dan lihat bagaimana energi kinetik berubah menjadi panas.',
      },
    ],
  },
  {
    id: 'energi-orbit',
    label: 'Energi & Orbit',
    icon: Orbit,
    sims: [
      {
        id: 'energy-skate-park-basics',
        title: 'Taman Skate: Energi',
        desc: 'Amati transformasi energi kinetik–potensial pada papan luncur tanpa gesekan.',
      },
      {
        id: 'energy-skate-park',
        title: 'Taman Skate: Pro',
        desc: 'Buat lintasan sendiri, atur gesekan, dan ukur energi mekanik secara detail.',
      },
      {
        id: 'energy-forms-and-changes',
        title: 'Bentuk & Perubahan Energi',
        desc: 'Telusuri aliran energi pada matahari, panel surya, air panas, dan bensin.',
      },
      {
        id: 'gravity-and-orbits',
        title: 'Gravitasi & Orbit',
        desc: 'Jalankan planet mengelilingi bintang dan lihat efek perubahan massa serta kecepatan.',
      },
      {
        id: 'my-solar-system',
        title: 'Tata Surya Saya',
        desc: 'Bentuk sistem bintang–planet–komet sendiri dan amati orbit yang terbentuk.',
      },
    ],
  },
  {
    id: 'gelombang-bunyi',
    label: 'Gelombang & Bunyi',
    icon: Waves,
    sims: [
      {
        id: 'waves-intro',
        title: 'Pengantar Gelombang',
        desc: 'Bandingkan gelombang air, bunyi, dan cahaya: frekuensi, amplitudo, dan panjang gelombang.',
      },
      {
        id: 'wave-on-a-string',
        title: 'Gelombang pada Tali',
        desc: 'Getarkan tali, atur tension dan redaman, lalu amati gelombang berjalan & berdiri.',
      },
      {
        id: 'interference',
        title: 'Interferensi Gelombang',
        desc: 'Gabungkan dua gelombang air/bunyi/cahaya dan amati pola interferensinya.',
      },
    ],
  },
  {
    id: 'optika',
    label: 'Optika & Cahaya',
    icon: Eye,
    sims: [
      {
        id: 'bending-light',
        title: 'Pembiasan Cahaya',
        desc: 'Bandingkan pembiasan pada dua medium dengan indeks bias berbeda.',
      },
      {
        id: 'geometric-optics',
        title: 'Optika Geometri',
        desc: 'Susun lensa dan cermin, lalu amati pembentukan bayangan nyata & maya.',
      },
      {
        id: 'color-vision',
        title: 'Penglihatan Warna',
        desc: 'Campurkan cahaya merah, hijau, dan biru untuk membuat warna yang kamu lihat.',
      },
    ],
  },
  {
    id: 'listrik-magnet',
    label: 'Listrik & Magnet',
    icon: Magnet,
    sims: [
      {
        id: 'circuit-construction-kit-dc',
        title: 'Rangkaian Listrik DC',
        desc: 'Rakit rangkaian seri & paralel lengkap dengan baterai, lampu, hambatan, dan multimeter.',
      },
      {
        id: 'charges-and-fields',
        title: 'Muatan & Medan Listrik',
        desc: 'Letakkan muatan positif/negatif dan amati medan listrik serta potensialnya.',
      },
      {
        id: 'john-travoltage',
        title: 'Listrik Statis',
        desc: 'Geser kaki di karpet lalu dekatkan tangan ke pintu — percikan listrik statis muncul.',
      },
      {
        id: 'magnets-and-electromagnets',
        title: 'Magnet & Elektromagnet',
        desc: 'Uji daya tarik magnet batang dan elektromagnet dengan arus yang bisa diatur.',
      },
      {
        id: 'faradays-law',
        title: 'Hukum Faraday',
        desc: 'Gerakkan magnet melewati kumparan dan amati induksi elektromagnetik.',
      },
      {
        id: 'ohms-law',
        title: 'Hukum Ohm',
        desc: 'Ubah tegangan dan hambatan, lalu lihat arus mengikuti V = I · R.',
      },
    ],
  },
  {
    id: 'termodinamika',
    label: 'Termodinamika',
    icon: Flame,
    sims: [
      {
        id: 'gas-properties',
        title: 'Sifat Gas',
        desc: 'Pompa gas ke dalam kotak, ukur tekanan–volume–temperatur (kinetik gas ideal).',
      },
      {
        id: 'states-of-matter-basics',
        title: 'Wujud Zat: Dasar',
        desc: 'Amati atom berperilaku sebagai padatan, cairan, gas, dan plasma.',
      },
      {
        id: 'blackbody-spectrum',
        title: 'Spektrum Benda Hitam',
        desc: 'Ubah suhu benda dan lihat bagaimana spektrum radiasi panasnya berubah.',
      },
    ],
  },
  {
    id: 'fluida',
    label: 'Fluida',
    icon: Droplets,
    sims: [
      {
        id: 'density',
        title: 'Massa Jenis',
        desc: 'Tentukan massa jenis tiap blok dan prediksi apakah ia mengapung atau tenggelam.',
      },
      {
        id: 'under-pressure',
        title: 'Tekanan dalam Fluida',
        desc: 'Selami air dan amati tekanan meningkat terhadap kedalaman, massa jenis, dan gravitasi.',
      },
      {
        id: 'fluid-pressure-and-flow',
        title: 'Tekanan & Aliran Fluida',
        desc: 'Ukur tekanan pada pipa sempit & lebar — prinsip Bernoulli secara visual.',
      },
    ],
  },
  {
    id: 'modern-inti',
    label: 'Fisika Modern & Inti',
    icon: Radiation,
    sims: [
      {
        id: 'photoelectric-effect',
        title: 'Efek Fotolistrik',
        desc: 'Sinar cahaya pada logam dan amati elektron lepas — awal teori kuantum.',
      },
      {
        id: 'models-of-the-hydrogen-atom',
        title: 'Model Atom Hidrogen',
        desc: 'Telusuri perkembangan model atom: dari klasik, Bohr, hingga de Broglie.',
      },
      {
        id: 'rutherford-scattering',
        title: 'Hamburan Rutherford',
        desc: 'Plasmakan sinar alfa pada lembaran emas dan temukan inti atom.',
      },
      {
        id: 'radioactive-dating-game',
        title: 'Penentuan Usia Radiometrik',
        desc: 'Ukur peluruhan isotop untuk menentukan usia benda hingga ribuan tahun.',
      },
    ],
  },
]

const totalSims = categories.reduce((total, category) => total + category.sims.length, 0)

export default function PhetLab() {
  const [categoryId, setCategoryId] = useState(categories[0].id)
  const [simId, setSimId] = useState(categories[0].sims[0].id)
  const [iframeKey, setIframeKey] = useState(0)

  const category = categories.find((item) => item.id === categoryId)
  const sim = category.sims.find((item) => item.id === simId) || category.sims[0]

  const pickCategory = (nextCategory) => {
    setCategoryId(nextCategory.id)
    setSimId(nextCategory.sims[0].id)
    setIframeKey((key) => key + 1)
  }

  const pickSim = (nextSim) => {
    if (nextSim.id === simId) {
      setIframeKey((key) => key + 1)
      return
    }
    setSimId(nextSim.id)
    setIframeKey((key) => key + 1)
  }

  return (
    <section className="section border-t border-[var(--border)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Perpustakaan PhET"
            title={`Simulasi lengkap seluruh materi fisika — ${totalSims} lab interaktif.`}
            description="Kumpulan simulasi resmi PhET (University of Colorado Boulder): pilih topik, klik simulasi, lalu mainkan langsung di halaman ini tanpa instalasi apa pun."
          />
        </Reveal>

        {/* Pemilih kategori */}
        <div className="mt-8 flex gap-1.5 overflow-x-auto pb-1.5">
          {categories.map((item) => {
            const Icon = item.icon
            const active = item.id === categoryId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => pickCategory(item)}
                className={cn(
                  'admin-tab shrink-0',
                  active && 'active',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 font-[var(--font-mono)] text-[8.5px]',
                    active
                      ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)]'
                      : 'bg-[var(--surface-2)] text-[var(--text-muted)]',
                  )}
                >
                  {item.sims.length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Pemutar simulasi */}
        <div className="card mt-4 overflow-hidden p-4 md:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-[var(--font-display)] text-[14px] font-semibold text-[var(--text)]">
                {sim.title}
              </h3>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[var(--text-muted)]">
                {sim.desc}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="icon-btn h-8 w-8"
                onClick={() => setIframeKey((key) => key + 1)}
                aria-label="Muat ulang simulasi"
                title="Muat ulang simulasi"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
              <a
                href={phetUrl(sim.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Buka di tab baru
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
            <iframe
              key={`${sim.id}-${iframeKey}`}
              src={phetUrl(sim.id)}
              title={`Simulasi PhET — ${sim.title}`}
              className="h-[480px] w-full md:h-[600px]"
              loading="lazy"
              allow="fullscreen"
              allowFullScreen
            />
          </div>

          <p className="mt-2.5 text-center text-[9px] leading-relaxed text-[var(--text-muted)]">
            Simulasi oleh{' '}
            <a
              href="https://phet.colorado.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              PhET Interactive Simulations
            </a>{' '}
            · University of Colorado Boulder — dibagikan dengan izin.
          </p>
        </div>

        {/* Daftar simulasi pada kategori aktif */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {category.sims.map((item, index) => {
            const Icon = category.icon
            const active = item.id === simId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => pickSim(item)}
                className={cn(
                  'card card-hover group flex h-full items-start gap-3 p-4 text-left',
                  active &&
                    'border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_7%,transparent)]',
                )}
              >
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-xl border',
                    active
                      ? 'border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]',
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold leading-snug text-[var(--text)]">
                      {item.title}
                    </span>
                    <span className="font-[var(--font-mono)] text-[8.5px] text-[var(--text-muted)] opacity-0 transition group-hover:opacity-100">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="mt-1 block text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
