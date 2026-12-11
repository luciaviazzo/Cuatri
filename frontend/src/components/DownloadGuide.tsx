import { useId } from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'

const stepCircle = [
  'border-rainbow-rosa-border bg-rainbow-rosa-bg text-rainbow-rosa-text',
  'border-rainbow-verde-border bg-rainbow-verde-bg text-rainbow-verde-text',
  'border-rainbow-celeste-border bg-rainbow-celeste-bg text-rainbow-celeste-text',
]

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

/** Guía de tres pasos para descargar el reporte del SIU Guaraní. */
export function DownloadGuide() {
  const headingId = useId()
  const { title, steps } = careerUploadCopy.guide

  return (
    <section
      aria-labelledby={headingId}
      className="overflow-hidden rounded-2xl border border-control-border bg-white text-left"
    >
      <div className="flex items-center gap-3 border-b border-rainbow-amarillo-border bg-rainbow-amarillo-bg px-5 py-4 text-rainbow-amarillo-text">
        <InfoIcon />
        <h2 id={headingId} className="font-display text-base font-bold sm:text-lg">
          {title}
        </h2>
      </div>
      <ol className="space-y-5 px-5 py-5">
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
    </section>
  )
}
