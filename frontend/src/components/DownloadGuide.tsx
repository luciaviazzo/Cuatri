import { useEffect, useId, useRef, useState } from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'

const stepCircle = [
  'border-rainbow-rosa-border bg-rainbow-rosa-bg text-rainbow-rosa-text',
  'border-rainbow-verde-border bg-rainbow-verde-bg text-rainbow-verde-text',
  'border-rainbow-celeste-border bg-rainbow-celeste-bg text-rainbow-celeste-text',
]

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.5" fill="currentColor" />
    </svg>
  )
}

/**
 * Guía de tres pasos para descargar el reporte del SIU Guaraní. Se muestra como un botón que abre
 * una ventana modal: no ocupa lugar en la pantalla y se consulta solo cuando hace falta.
 */
export function DownloadGuide() {
  const [open, setOpen] = useState(false)
  const headingId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const { title, steps, close, gotIt } = careerUploadCopy.guide

  useEffect(() => {
    if (!open) return
    const opener = trigger.current
    closeButton.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      // El foco no sale de la ventana mientras está abierta.
      const items = dialog.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!items || items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      opener?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl border border-rainbow-amarillo-border bg-rainbow-amarillo-bg px-5 py-3 text-left font-display text-base font-bold text-rainbow-amarillo-text hover:brightness-95 sm:text-lg"
      >
        <InfoIcon />
        <span>{title}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-end bg-ink/50 sm:place-items-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white text-left shadow-xl sm:rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-rainbow-amarillo-border bg-rainbow-amarillo-bg px-5 py-4 text-rainbow-amarillo-text">
              <InfoIcon />
              <h2 id={headingId} className="min-w-0 flex-1 font-display text-base font-bold sm:text-lg">
                {title}
              </h2>
              <button
                ref={closeButton}
                type="button"
                aria-label={close}
                onClick={() => setOpen(false)}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-xl leading-none hover:bg-white/50"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <ol className="space-y-5 overflow-y-auto px-5 py-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${stepCircle[index]}`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{step.title}</p>
                    <p className="mt-1 text-ink-soft">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="border-t border-control-border/40 px-5 py-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-h-12 w-full cursor-pointer rounded-xl border-2 border-rose-deep bg-rose-powder px-6 py-3 font-display text-base font-bold text-ink hover:bg-rose-powder/70 sm:w-auto"
              >
                {gotIt}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
