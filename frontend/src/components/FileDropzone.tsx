import {
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  type MouseEvent,
  type Ref,
} from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'

export interface FileDropzoneHandle {
  openPicker: () => void
  focusChooseButton: () => void
}

interface FileDropzoneProps {
  onFileSelected: (file: File) => void
  ref?: Ref<FileDropzoneHandle>
  /** Con un archivo ya elegido solo queda el selector oculto: "Cambiar archivo" lo abre. */
  compact?: boolean
}

const carriesFiles = (event: DragEvent) => Array.from(event.dataTransfer?.types ?? []).includes('Files')

function UploadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 16V5" />
      <path d="m7 9 5-5 5 5" />
      <path d="M5 20h14" />
    </svg>
  )
}

/**
 * Área de carga: se puede tocar en cualquier punto o usar el botón "Elegir archivo" y, como
 * comodidad adicional, arrastrar y soltar. Todo lo que se hace arrastrando se hace con el botón y
 * con teclado.
 */
export function FileDropzone({ onFileSelected, ref, compact = false }: FileDropzoneProps) {
  const input = useRef<HTMLInputElement>(null)
  const chooseButton = useRef<HTMLDivElement>(null)
  const hintId = useId()
  const [dragging, setDragging] = useState(false)
  const [dropped, setDropped] = useState<File[]>([])
  // Entrar a un hijo dispara dragleave en el padre: se cuentan entradas y salidas para no parpadear.
  const depth = useRef(0)

  useImperativeHandle(
    ref,
    () => ({
      openPicker: () => input.current?.click(),
      focusChooseButton: () => chooseButton.current?.focus(),
    }),
    [],
  )

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // Se limpia para que elegir el mismo archivo otra vez vuelva a disparar el cambio.
    event.target.value = ''
    if (file) {
      setDropped([])
      onFileSelected(file)
    }
  }

  // Tocar cualquier punto del área abre el selector (los controles de adentro hacen lo suyo).
  const handleAreaClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, input, a')) return
    input.current?.click()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      input.current?.click()
    }
  }

  const handleDragEnter = (event: DragEvent) => {
    if (!carriesFiles(event)) return
    event.preventDefault()
    depth.current += 1
    setDragging(true)
  }

  const handleDragOver = (event: DragEvent) => {
    if (!carriesFiles(event)) return
    event.preventDefault()
  }

  const handleDragLeave = (event: DragEvent) => {
    if (!carriesFiles(event)) return
    depth.current = Math.max(0, depth.current - 1)
    if (depth.current === 0) setDragging(false)
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    depth.current = 0
    setDragging(false)
    const files = Array.from(event.dataTransfer?.files ?? [])
    if (files.length === 0) return
    if (files.length === 1) {
      setDropped([])
      onFileSelected(files[0])
    } else {
      setDropped(files)
    }
  }

  const choose = (file: File) => {
    setDropped([])
    onFileSelected(file)
  }

  const fileInput = (
    <input
      ref={input}
      type="file"
      accept=".pdf,.xls,application/pdf,application/vnd.ms-excel"
      onChange={handleChange}
      className="sr-only"
      tabIndex={-1}
      aria-hidden="true"
    />
  )

  if (compact) return fileInput

  return (
    <div
      onClick={handleAreaClick}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-6 text-center ${
        dragging
          ? 'border-rose-deep bg-white'
          : 'border-rainbow-celeste-border bg-rainbow-celeste-bg/30'
      }`}
    >
      {/* Todo el área abre el selector; para teclado y lectores es un único control. */}
      <div
        ref={chooseButton}
        role="button"
        tabIndex={0}
        aria-label={careerUploadCopy.chooseFile}
        aria-describedby={hintId}
        onKeyDown={handleKeyDown}
        className="flex w-full flex-col items-center rounded-xl py-2"
      >
        <span
          aria-hidden="true"
          className="mx-auto grid size-12 place-items-center rounded-2xl bg-rainbow-celeste-bg text-rainbow-celeste-text"
        >
          <UploadIcon />
        </span>
        <p className="mt-3 font-display text-lg font-bold text-rainbow-celeste-text sm:text-xl">
          {dragging ? careerUploadCopy.dropActive : careerUploadCopy.dropzoneTitle}
        </p>
        <p id={hintId} className="mt-2 text-base text-ink-soft">{careerUploadCopy.dropzoneText}</p>
        <p className="mt-2">
          <span className="inline-flex rounded-full border border-rainbow-celeste-border bg-rainbow-celeste-bg px-3 py-1 text-sm font-semibold text-rainbow-celeste-text">
            {careerUploadCopy.dropzoneHint}
          </span>
        </p>
      </div>
      {fileInput}

      {dropped.length > 1 && (
        <div className="mt-4 w-full border-t border-control-border/40 pt-3">
          <p className="font-semibold text-ink">{careerUploadCopy.multipleDropped(dropped.length)}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {dropped.map((file, index) => (
              <li key={`${file.name}-${index}`}>
                <button
                  type="button"
                  onClick={() => choose(file)}
                  className="cursor-pointer rounded-lg border border-control-border bg-white px-3 py-2 font-semibold text-rose-deep underline underline-offset-4"
                >
                  {file.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
