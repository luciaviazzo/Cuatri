import { Fragment, useId } from 'react'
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

/** Texto con **resaltados**: lo que va entre dobles asteriscos sale en negrita. */
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-bold text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** Guía de tres pasos para descargar el reporte del SIU Guaraní. */
export function DownloadGuide() {
  const headingId = useId()
  const { title, steps } = careerUploadCopy.guide

  return (
    <section
      aria-labelledby={headingId}
      className="overflow-hidden rounded-2xl border border-control-border/50 bg-white/60 text-left"
    >
      <div className="flex items-center gap-3 border-b border-rainbow-amarillo-border bg-rainbow-amarillo-bg px-5 py-4 text-rainbow-amarillo-text">
        <InfoIcon />
        <h2 id={headingId} className="font-display text-base font-bold sm:text-lg">
          {title}
        </h2>
      </div>
      <ol className="px-5 py-6">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-full border-2 text-base font-bold ${stepCircle[index]}`}
              >
                {index + 1}
              </span>
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="my-1 w-0.5 flex-1 rounded-full bg-control-border/30" />
              )}
            </div>
            <div className={`min-w-0 ${index < steps.length - 1 ? 'pb-6' : ''}`}>
              <p className="font-semibold text-ink">{step.title}</p>
              <p className="mt-1 text-ink-soft">
                <Highlighted text={step.text} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
