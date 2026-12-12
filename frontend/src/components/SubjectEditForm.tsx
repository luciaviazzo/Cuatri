import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { careerUploadCopy } from '../pages/careerUploadCopy'
import type { Materia } from '../types/plan'
import {
  buildChanges,
  draftOf,
  type SubjectChanges,
  type SubjectEditDraft,
  type SubjectEditErrors,
} from '../utils/subjectEdit'
import { primaryButtonSmClass, secondaryButtonSmClass } from './buttonStyles'

interface SubjectEditFormProps {
  subject: Materia
  /** Todas las materias del resultado: sirven para reconocer las correlativas. */
  allSubjects: Materia[]
  onSave: (changes: SubjectChanges) => void
  onCancel: () => void
}

const field =
  'mt-1 block w-full rounded-xl border border-control-border bg-white px-3 py-2 text-base text-ink aria-[invalid=true]:border-rainbow-rosa-border aria-[invalid=true]:bg-rainbow-rosa-bg/40'

/** Mini-formulario para corregir nombre, año y correlativas de una materia ya extraída. */
export function SubjectEditForm({ subject, allSubjects, onSave, onCancel }: SubjectEditFormProps) {
  const copy = careerUploadCopy.edit
  const base = useId()
  const [draft, setDraft] = useState<SubjectEditDraft>(() => draftOf(subject))
  const [errors, setErrors] = useState<SubjectEditErrors>({})
  const nameField = useRef<HTMLInputElement>(null)
  const yearField = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameField.current?.focus()
  }, [])

  const set = (key: keyof SubjectEditDraft, value: string) =>
    setDraft((previous) => ({ ...previous, [key]: value }))

  const save = (event: FormEvent) => {
    event.preventDefault()
    const built = buildChanges(draft, subject, allSubjects)
    if (!built.ok) {
      setErrors(built.errors)
      ;(built.errors.name ? nameField : yearField).current?.focus()
      return
    }
    onSave(built.changes)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onCancel()
    }
  }

  return (
    <form
      onSubmit={save}
      onKeyDown={onKeyDown}
      noValidate
      aria-label={copy.formLabel(subject.name)}
      className="w-full space-y-4"
    >
      <div>
        <label htmlFor={`${base}-name`} className="block text-sm font-semibold text-ink">
          {copy.nameLabel}
        </label>
        <input
          id={`${base}-name`}
          ref={nameField}
          type="text"
          value={draft.name}
          onChange={(event) => set('name', event.target.value)}
          aria-invalid={errors.name === true}
          aria-describedby={errors.name ? `${base}-name-error` : undefined}
          className={field}
        />
        {errors.name && (
          <p id={`${base}-name-error`} className="mt-1 text-sm font-medium text-rainbow-rosa-text">
            {copy.errors.name}
          </p>
        )}
      </div>

      <div className="max-w-40">
        <label htmlFor={`${base}-year`} className="block text-sm font-semibold text-ink">
          {copy.yearLabel}
        </label>
        <input
          id={`${base}-year`}
          ref={yearField}
          type="text"
          inputMode="numeric"
          value={draft.year}
          onChange={(event) => set('year', event.target.value)}
          aria-invalid={errors.year === true}
          aria-describedby={errors.year ? `${base}-year-error` : undefined}
          className={field}
        />
        {errors.year && (
          <p id={`${base}-year-error`} className="mt-1 text-sm font-medium text-rainbow-rosa-text">
            {copy.errors.year}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${base}-prerequisites`} className="block text-sm font-semibold text-ink">
          {copy.prerequisitesLabel}
        </label>
        <textarea
          id={`${base}-prerequisites`}
          rows={3}
          value={draft.prerequisites}
          onChange={(event) => set('prerequisites', event.target.value)}
          aria-describedby={`${base}-prerequisites-help`}
          className={field}
        />
        <p id={`${base}-prerequisites-help`} className="mt-1 text-sm text-ink-soft">
          {copy.prerequisitesHelp}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={primaryButtonSmClass}>
          {copy.save}
        </button>
        <button type="button" onClick={onCancel} className={secondaryButtonSmClass}>
          {copy.cancel}
        </button>
      </div>
    </form>
  )
}
