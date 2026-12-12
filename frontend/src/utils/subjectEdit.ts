import type { Materia, Requisito } from '../types/plan'

/** Lo que la persona escribe en el mini-formulario de una materia: todo texto. */
export interface SubjectEditDraft {
  name: string
  year: string
  /** Una correlativa por línea. */
  prerequisites: string
}

export type SubjectEditErrors = Partial<Record<'name' | 'year', true>>

/** Los campos de una materia que se pueden corregir. */
export type SubjectChanges = Pick<Materia, 'name' | 'year' | 'prerequisites'>

/** Borrador inicial con los valores actuales de la materia. */
export function draftOf(subject: Materia): SubjectEditDraft {
  return {
    name: subject.name,
    year: subject.year === null ? '' : String(subject.year),
    prerequisites: (subject.prerequisites ?? []).map((item) => item.text).join('\n'),
  }
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/**
 * Valida el borrador y arma los cambios. Una correlativa que coincide con el código o el nombre de
 * otra materia es `subject`; si no, `unparsed` (texto sin interpretar).
 */
export function buildChanges(
  draft: SubjectEditDraft,
  original: Materia,
  all: Materia[],
): { ok: true; changes: SubjectChanges } | { ok: false; errors: SubjectEditErrors } {
  const errors: SubjectEditErrors = {}
  const name = draft.name.trim()
  if (name === '') errors.name = true

  let year: number | null = null
  const yearText = draft.year.trim()
  if (yearText !== '') {
    if (!/^\d$/.test(yearText) || Number(yearText) < 1) errors.year = true
    else year = Number(yearText)
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  const lines = draft.prerequisites
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')

  let prerequisites: Requisito[] | null
  if (lines.length === 0) {
    // Vacío: si no tenía dato sigue "sin determinar"; si tenía correlativas, ahora no tiene ninguna.
    prerequisites = original.prerequisites === null ? null : []
  } else {
    prerequisites = lines.map((text) => ({
      kind: all.some((other) => other !== original && ((other.code !== null && same(other.code, text)) || same(other.name, text)))
        ? 'subject'
        : 'unparsed',
      text,
    }))
  }

  return { ok: true, changes: { name, year, prerequisites } }
}
