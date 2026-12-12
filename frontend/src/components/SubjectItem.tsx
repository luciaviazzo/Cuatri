import { useEffect, useRef, useState } from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'
import type { Estado, Materia } from '../types/plan'
import { formatCredits } from '../utils/format'
import type { SubjectChanges } from '../utils/subjectEdit'
import { SubjectEditForm } from './SubjectEditForm'

const chip =
  'inline-flex shrink-0 items-center rounded-full border px-3 py-1 text-sm font-semibold whitespace-nowrap'
const chipNeutral = `${chip} border-control-border bg-cream text-ink-soft`
const chipApproved = `${chip} border-rainbow-verde-border bg-rainbow-verde-bg text-rainbow-verde-text`
const chipElective = `${chip} border-rainbow-violeta-border bg-rainbow-violeta-bg text-rainbow-violeta-text`

function StatusChip({ status }: { status: Estado | null }) {
  if (status === null) return <span className={chipNeutral}>{careerUploadCopy.noStatus}</span>
  if (status.kind === 'approved') {
    return <span className={chipApproved}>{careerUploadCopy.approved(status.grade)}</span>
  }
  if (status.kind === 'in_progress') {
    return <span className={chipNeutral}>{careerUploadCopy.inProgress}</span>
  }
  // Estado que el archivo trae y Cuatri no interpreta: se muestra literal, sin convertirlo.
  return <span className={chipNeutral}>{status.text ?? careerUploadCopy.noStatus}</span>
}

function PencilIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  )
}

interface SubjectItemProps {
  subject: Materia
  /** Con esto la materia se puede corregir (lápiz + mini-formulario). */
  onSave?: (changes: SubjectChanges) => void
  /** Todas las materias del resultado, para reconocer las correlativas al editar. */
  allSubjects?: Materia[]
}

/** Una materia detectada: código, nombre, créditos, año, correlativas y chips de optativa y de estado. */
export function SubjectItem({ subject, onSave, allSubjects = [] }: SubjectItemProps) {
  const [editing, setEditing] = useState(false)
  const pencil = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  // Al cerrar el mini-formulario el foco vuelve al lápiz, que existe de nuevo recién en este render.
  useEffect(() => {
    if (!editing && restoreFocus.current) {
      restoreFocus.current = false
      pencil.current?.focus()
    }
  }, [editing])

  const close = () => {
    restoreFocus.current = true
    setEditing(false)
  }

  if (editing && onSave) {
    return (
      <li className="rounded-xl border border-rose-deep bg-white px-4 py-4 text-left sm:text-base">
        <SubjectEditForm
          subject={subject}
          allSubjects={allSubjects}
          onSave={(changes) => {
            onSave(changes)
            close()
          }}
          onCancel={close}
        />
      </li>
    )
  }

  const details = [
    subject.credits === null ? null : careerUploadCopy.credits(formatCredits(subject.credits)),
    subject.year === null ? null : careerUploadCopy.year(subject.year),
  ].filter((part): part is string => part !== null)

  return (
    <li className="rounded-xl border border-control-border bg-white px-4 py-3 text-left text-sm sm:flex sm:items-center sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="break-words text-ink">
          <span className="mr-2 text-sm text-ink-soft tabular-nums">
            {subject.code ?? (
              <>
                <span className="sr-only">Código: </span>
                {careerUploadCopy.noData}
              </>
            )}
          </span>
          <span className="font-semibold">{subject.name}</span>
        </p>
        <p className="mt-1 text-sm text-ink-soft">
          {subject.credits === null ? (
            <>
              <span className="sr-only">Créditos: </span>
              {careerUploadCopy.noData}
            </>
          ) : (
            details.join(' · ')
          )}
          {subject.credits === null && subject.year !== null && ` · ${careerUploadCopy.year(subject.year)}`}
        </p>
        {subject.prerequisites !== null && (
          <p className="mt-1 text-sm text-ink-soft">
            {subject.prerequisites.length === 0
              ? careerUploadCopy.noPrerequisites
              : careerUploadCopy.prerequisites(subject.prerequisites.map((item) => item.text).join(', '))}
          </p>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0 sm:justify-end">
        {subject.is_elective && <span className={chipElective}>{careerUploadCopy.optional}</span>}
        <StatusChip status={subject.status} />
        {onSave && (
          <button
            ref={pencil}
            type="button"
            aria-label={careerUploadCopy.edit.button(subject.name)}
            onClick={() => setEditing(true)}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-rose-deep hover:bg-rose-powder/30"
          >
            <PencilIcon />
          </button>
        )}
      </div>
    </li>
  )
}
