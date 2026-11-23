import { CheckCircle2, X, AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function Toast({ toast, onClose }) {
  if (!toast) return null
  const success = toast.type !== 'error'
  return (
    <div
      role="status"
      className={cn(
        'fixed bottom-5 right-5 z-[120] flex max-w-sm items-start gap-2.5 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-md animate-[pop-in_0.25s_ease-out]',
        success
          ? 'border-[color-mix(in_srgb,var(--success)_35%,transparent)] bg-[color-mix(in_srgb,var(--surface-solid)_88%,transparent)] text-[var(--success)]'
          : 'border-[color-mix(in_srgb,var(--danger)_35%,transparent)] bg-[color-mix(in_srgb,var(--surface-solid)_88%,transparent)] text-[var(--danger)]',
      )}
    >
      {success ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      <p className="flex-1 text-[11.5px] font-medium leading-relaxed text-[var(--text)]">{toast.message}</p>
      <button
        type="button"
        onClick={onClose}
        className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
        aria-label="Tutup notifikasi"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  )
}
