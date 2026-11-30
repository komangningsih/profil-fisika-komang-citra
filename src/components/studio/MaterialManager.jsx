import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock,
  Eye,
  FileText,
  FlaskConical,
  Loader2,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { emptyMaterial, useContent } from '../../lib/content'
import { cn, excerptFromMarkdown, formatDate, slugify } from '../../lib/utils'
import Markdown from '../Markdown'
import ConfirmDialog from './ConfirmDialog'

const simulationOptions = [
  { value: '', label: 'Tanpa simulasi' },
  { value: 'newton-second', label: 'Lab Hukum II Newton' },
  { value: 'action-reaction', label: 'Demo aksi–reaksi' },
]

export default function MaterialManager({ notify }) {
  const { materials, saveMaterial, deleteMaterial } = useContent()
  const [draft, setDraft] = useState(() => ({ ...emptyMaterial, order: materials.length + 1 }))
  const [editingId, setEditingId] = useState('')
  const [mode, setMode] = useState('write')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  const sorted = [...materials].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  const categories = Array.from(new Set(sorted.map((material) => material.category).filter(Boolean)))
  const selected = editingId ? sorted.find((material) => material.id === editingId) : null

  const startNew = () => {
    setDraft({ ...emptyMaterial, order: materials.length + 1 })
    setEditingId('')
    setMode('write')
  }

  const edit = (material) => {
    setDraft({ ...emptyMaterial, ...material })
    setEditingId(material.id)
    setMode('write')
    window.scrollTo({ top: 120, behavior: 'smooth' })
  }

  const update = (field) => (event) => {
    setDraft((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const save = async () => {
    if (!draft.title.trim()) {
      notify('error', 'Judul materi wajib diisi.')
      return
    }
    if (!draft.content_markdown.trim()) {
      notify('error', 'Isi materi belum ditulis.')
      return
    }
    setBusy(true)
    try {
      await saveMaterial({
        ...draft,
        id: editingId,
        slug: draft.slug || draft.title,
        excerpt: draft.excerpt?.trim() || excerptFromMarkdown(draft.content_markdown, 160),
        order: Number(draft.order) || materials.length + 1,
      })
      notify('success', editingId ? 'Perubahan materi berhasil disimpan.' : 'Materi baru berhasil dipublikasikan.')
      startNew()
    } catch (error) {
      notify('error', error.message || 'Gagal menyimpan materi.')
    } finally {
      setBusy(false)
    }
  }

  const requestDelete = (material) => {
    setConfirm({
      title: 'Hapus materi ini?',
      description: `"${material.title}" akan dihapus. Kuis yang tertaut tidak ikut terhapus, tetapi tautan materinya akan dilepas.`,
      confirmLabel: 'Hapus materi',
      action: async () => {
        try {
          await deleteMaterial(material.id)
          if (editingId === material.id) startNew()
          notify('success', 'Materi berhasil dihapus.')
        } catch (error) {
          notify('error', error.message || 'Gagal menghapus materi.')
        }
      },
    })
  }

  return (
    <>
      <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="card h-fit p-4 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-[var(--font-display)] text-[13px] font-semibold text-[var(--text)]">
                Perpustakaan materi
              </h2>
              <p className="text-[9px] text-[var(--text-muted)]">{materials.length} materi tersimpan</p>
            </div>
            <button type="button" className="icon-btn h-8 w-8" onClick={startNew} aria-label="Tambah materi baru" title="Materi baru">
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 grid max-h-[560px] gap-1.5 overflow-y-auto pr-1">
            {sorted.map((material) => {
              const active = material.id === editingId
              return (
                <div
                  key={material.id}
                  className={cn(
                    'group flex items-start gap-1 rounded-xl border p-2 transition',
                    active
                      ? 'border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_7%,transparent)]'
                      : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-2)]',
                  )}
                >
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => edit(material)}>
                    <p className="line-clamp-2 text-[11.5px] font-medium leading-snug text-[var(--text)]">
                      {material.title}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[8.5px] text-[var(--text-muted)]">
                      <span>{material.category || 'Fisika'}</span>
                      <span className="h-0.5 w-0.5 rounded-full bg-current" />
                      <span>{material.read_minutes || 5} menit</span>
                      {material.simulation_type && <FlaskConical className="h-2.5 w-2.5 text-[var(--accent)]" />}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => requestDelete(material)}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[var(--text-muted)] opacity-60 transition hover:bg-[color-mix(in_srgb,var(--danger)_10%,transparent)] hover:text-[var(--danger)] group-hover:opacity-100"
                    aria-label={`Hapus ${material.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            })}
            {sorted.length === 0 && (
              <p className="rounded-xl border border-dashed border-[var(--border)] px-3 py-6 text-center text-[10px] text-[var(--text-muted)]">
                Belum ada materi. Tambahkan materi pertamamu.
              </p>
            )}
          </div>

          <div className="my-3 divider" />
          <button type="button" className="btn btn-secondary btn-sm w-full" onClick={startNew}>
            <Plus className="h-3.5 w-3.5" />
            Materi baru
          </button>
        </aside>

        <section className="card p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_9%,transparent)] text-[var(--accent)]">
                  {editingId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
                <h2 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--text)]">
                  {editingId ? 'Edit materi' : 'Materi baru'}
                </h2>
              </div>
              <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                Tulis dengan Markdown dan LaTeX. Pratinjau sebelum menyimpan.
              </p>
            </div>
            {selected && (
              <div className="flex items-center gap-1.5">
                <Link to={`/materi/${selected.slug}`} className="btn btn-ghost btn-sm" target="_blank">
                  <Eye className="h-3.5 w-3.5" />
                  Lihat
                </Link>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => requestDelete(selected)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </button>
              </div>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="material-title">
                Judul materi
                <span className="text-[9px] font-normal text-[var(--text-muted)]">wajib</span>
              </label>
              <input
                id="material-title"
                className="field"
                value={draft.title}
                onChange={update('title')}
                placeholder="Contoh: Hukum II Newton: Rumus yang Menggerakkan Dunia"
              />
            </div>

            <div>
              <label className="field-label" htmlFor="material-slug">
                Slug URL
                <span className="text-[9px] font-normal text-[var(--text-muted)]">otomatis bila kosong</span>
              </label>
              <input
                id="material-slug"
                className="field font-[var(--font-mono)] text-[11px]"
                value={draft.slug}
                onChange={update('slug')}
                placeholder={slugify(draft.title) || 'hukum-newton'}
              />
              <p className="field-hint">/materi/{slugify(draft.slug || draft.title) || '…'}</p>
            </div>

            <div>
              <label className="field-label" htmlFor="material-category">
                Kategori
              </label>
              <input
                id="material-category"
                className="field"
                list="material-categories"
                value={draft.category}
                onChange={update('category')}
                placeholder="Mekanika"
              />
              <datalist id="material-categories">
                {categories.map((category) => (
                  <option key={category} value={category} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="field-label" htmlFor="material-simulation">
                Simulasi terkait
              </label>
              <select
                id="material-simulation"
                className="field"
                value={draft.simulation_type || ''}
                onChange={update('simulation_type')}
              >
                {simulationOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="material-order">
                Urutan tampil
              </label>
              <input
                id="material-order"
                type="number"
                min="1"
                className="field"
                value={draft.order}
                onChange={update('order')}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="material-excerpt">
                Ringkasan kartu
                <span className="text-[9px] font-normal text-[var(--text-muted)]">maks. 200 karakter</span>
              </label>
              <textarea
                id="material-excerpt"
                className="field min-h-[74px]"
                value={draft.excerpt || ''}
                onChange={update('excerpt')}
                placeholder="Ringkasan singkat yang muncul di kartu materi…"
                maxLength={200}
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <label className="field-label mb-0" htmlFor="material-content">
                Isi materi
                <span className="ml-2 text-[9px] font-normal text-[var(--text-muted)]">Markdown + LaTeX</span>
              </label>
              <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
                {[
                  { id: 'write', label: 'Tulis', icon: FileText },
                  { id: 'preview', label: 'Pratinjau', icon: Eye },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10px] font-medium transition',
                        mode === item.id
                          ? 'bg-[var(--surface-solid)] text-[var(--accent)] shadow-sm'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)]',
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {mode === 'write' ? (
              <>
                <textarea
                  id="material-content"
                  className="field min-h-[380px] font-[var(--font-mono)] text-[11.5px] leading-relaxed"
                  value={draft.content_markdown}
                  onChange={update('content_markdown')}
                  placeholder={'## Judul bagian\n\nTulis penjelasan di sini. Gunakan $F = m \\cdot a$ untuk rumus inline.\n\n$$\\sum \\vec{F} = m \\cdot \\vec{a}$$\n\n> Kutipan atau catatan penting.'}
                />
                <div className="mt-2 flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-[9px] leading-relaxed text-[var(--text-muted)]">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[var(--accent)]" />
                  <span>
                    Heading <code className="font-mono text-[var(--accent)]">##</code> otomatis menjadi daftar isi. Rumus memakai{' '}
                    <code className="font-mono text-[var(--accent)]">$...$</code> (inline) atau{' '}
                    <code className="font-mono text-[var(--accent)]">$$...$$</code> (blok).
                  </span>
                </div>
              </>
            ) : (
              <div className="preview-pane">
                {draft.title || draft.content_markdown ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip chip-accent">{draft.category || 'Mekanika'}</span>
                      {draft.simulation_type && (
                        <span className="chip chip-force">
                          <FlaskConical className="h-3 w-3" />
                          Lab interaktif
                        </span>
                      )}
                    </div>
                    <h1 className="h-display mt-3 text-[clamp(1.5rem,3vw,2rem)] text-[var(--text)]">
                      {draft.title || 'Judul materi'}
                    </h1>
                    <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-soft)]">
                      {draft.excerpt || excerptFromMarkdown(draft.content_markdown, 180) || 'Ringkasan materi…'}
                    </p>
                    <div className="my-4 divider" />
                    <Markdown>{draft.content_markdown || '_Belum ada isi materi._'}</Markdown>
                  </>
                ) : (
                  <div className="grid h-full min-h-[260px] place-items-center text-center">
                    <div>
                      <Eye className="mx-auto h-8 w-8 text-[var(--text-muted)] opacity-50" />
                      <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                        Tulis materi terlebih dahulu untuk melihat pratinjau.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-3 text-[9px] text-[var(--text-muted)]">
              {selected && (
                <>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Diperbarui {formatDate(selected.updated_at)}
                  </span>
                  <Link
                    to={`/materi/${selected.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    Buka halaman
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </>
              )}
              {!selected && <span>Materi akan langsung tampil di halaman /materi setelah disimpan.</span>}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-ghost btn-sm" onClick={startNew}>
                <X className="h-3.5 w-3.5" />
                Bersihkan
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={busy}>
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                {editingId ? 'Simpan perubahan' : 'Publikasikan materi'}
              </button>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title}
        description={confirm?.description}
        confirmLabel={confirm?.confirmLabel}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          confirm?.action?.()
          setConfirm(null)
        }}
      />
    </>
  )
}
