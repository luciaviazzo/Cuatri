import { careerUploadCopy } from '../pages/careerUploadCopy'
import { formatFileSize } from '../utils/format'

interface SelectedFileProps {
  file: File
  onChange: () => void
}

/** Muestra el archivo elegido (nombre y tamaño) y permite cambiarlo antes de analizar. */
export function SelectedFile({ file, onChange }: SelectedFileProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border border-rainbow-verde-border bg-white px-4 py-3 text-ink">
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-rainbow-verde-bg text-base font-bold text-rainbow-verde-text"
        >
          ✓
        </span>
        <p className="min-w-0 break-words">
          <span className="font-semibold">{file.name}</span>{' '}
          <span className="text-ink-soft">({formatFileSize(file.size)})</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onChange}
        className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-2 font-semibold text-rose-deep underline underline-offset-4"
      >
        {careerUploadCopy.changeFile}
      </button>
    </div>
  )
}
