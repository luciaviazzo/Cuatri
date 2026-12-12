import { careerUploadCopy } from '../pages/careerUploadCopy'
import { formatFileSize } from '../utils/format'

interface SelectedFileProps {
  file: File
  onChange: () => void
}

/** Extensión en mayúsculas ("PDF", "XLS") para la etiqueta del ícono. */
function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.')
  return dot >= 0 ? name.slice(dot + 1, dot + 5).toUpperCase() : ''
}

function FileIcon({ label }: { label: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 30" className="h-9 w-7" fill="none">
      <path
        d="M3 1h12l7 7v19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M15 1v7h7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <text
        x="12"
        y="22"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="currentColor"
        fontFamily="sans-serif"
      >
        {label}
      </text>
    </svg>
  )
}

/** Tarjeta del archivo elegido (ícono, nombre y tamaño) con "Cambiar archivo". */
export function SelectedFile({ file, onChange }: SelectedFileProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-2xl border border-rainbow-verde-border bg-rainbow-verde-bg/30 p-4 text-ink sm:p-5">
      <div className="flex min-w-0 items-center gap-4">
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-xl bg-rainbow-verde-bg text-rainbow-verde-text"
        >
          <FileIcon label={extensionOf(file.name)} />
        </span>
        <p className="min-w-0">
          <span className="block font-semibold break-words">{file.name}</span>
          <span className="block text-sm text-ink-soft">{formatFileSize(file.size)}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onChange}
        className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-control-border bg-white px-5 font-semibold text-ink hover:bg-cream"
      >
        {careerUploadCopy.changeFile}
      </button>
    </div>
  )
}
