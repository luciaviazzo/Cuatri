import type { Ref } from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'
import type { ExtractionErrorCode } from '../types/extraction'
import { PrimaryButton } from './PrimaryButton'
import { secondaryButtonSmClass } from './buttonStyles'

interface ErrorMessageProps {
  code: ExtractionErrorCode
  /** Solo con servicio no disponible: permite reintentar con el mismo archivo. */
  canRetry: boolean
  onChooseOther: () => void
  onRetry: () => void
  ref?: Ref<HTMLDivElement>
}

function AlertIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6" />
      <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

/** Tarjeta de error amable y distinta por causa, con las acciones para continuar. */
export function ErrorMessage({ code, canRetry, onChooseOther, onRetry, ref }: ErrorMessageProps) {
  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="rounded-2xl border border-rainbow-rosa-border bg-rainbow-rosa-bg/40 px-6 py-8 text-center text-rainbow-rosa-text"
    >
      <span
        aria-hidden="true"
        className="mx-auto grid size-16 place-items-center rounded-full bg-rainbow-rosa-bg"
      >
        <AlertIcon />
      </span>
      <h2 className="mt-4 font-display text-lg font-bold sm:text-xl">{careerUploadCopy.errorTitles[code]}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm sm:text-base">{careerUploadCopy.errors[code]}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {canRetry && (
          <PrimaryButton size="sm" onClick={onRetry}>
            {careerUploadCopy.retry}
          </PrimaryButton>
        )}
        {canRetry ? (
          <button type="button" onClick={onChooseOther} className={secondaryButtonSmClass}>
            {careerUploadCopy.chooseOther}
          </button>
        ) : (
          <PrimaryButton size="sm" onClick={onChooseOther}>
            {careerUploadCopy.chooseOther}
          </PrimaryButton>
        )}
        {code === 'no_subjects_found' && (
          <button
            type="button"
            disabled
            aria-describedby="manual-soon"
            className={`${secondaryButtonSmClass} disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {careerUploadCopy.manualEntry}
          </button>
        )}
      </div>
      {code === 'no_subjects_found' && (
        <p id="manual-soon" className="mt-3 text-sm">
          {careerUploadCopy.manualSoon}
        </p>
      )}
    </div>
  )
}
