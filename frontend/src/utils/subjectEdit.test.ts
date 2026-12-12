import { describe, expect, it } from 'vitest'
import type { Materia } from '../types/plan'
import { buildChanges, draftOf } from './subjectEdit'

function subject(changes: Partial<Materia>): Materia {
  return {
    code: null,
    name: 'Materia',
    activity_type: null,
    credits: null,
    group: null,
    is_elective: false,
    year: null,
    reported_year: null,
    reported_term: null,
    origin: null,
    prerequisites: null,
    status: null,
    ...changes,
  }
}

describe('draftOf', () => {
  it('toma los valores actuales y deja vacío lo que no tiene dato', () => {
    expect(draftOf(subject({ name: 'A' }))).toEqual({ name: 'A', year: '', prerequisites: '' })
    expect(
      draftOf(
        subject({
          name: 'B',
          year: 2,
          prerequisites: [
            { kind: 'subject', text: 'A' },
            { kind: 'unparsed', text: 'Ingreso' },
          ],
        }),
      ),
    ).toEqual({ name: 'B', year: '2', prerequisites: 'A\nIngreso' })
  })
})

describe('buildChanges', () => {
  const original = subject({ name: 'Análisis II', code: '02' })
  const all = [subject({ name: 'Análisis I', code: '01' }), original]

  it('el nombre es obligatorio', () => {
    expect(buildChanges({ name: '  ', year: '', prerequisites: '' }, original, all)).toEqual({
      ok: false,
      errors: { name: true },
    })
  })

  it.each(['0', '10', 'x', '2,5', '-1'])('año inválido: "%s"', (year) => {
    expect(buildChanges({ name: 'A', year, prerequisites: '' }, original, all)).toEqual({
      ok: false,
      errors: { year: true },
    })
  })

  it('acepta año vacío (sin determinar) o un entero de 1 a 9', () => {
    const empty = buildChanges({ name: 'A', year: '', prerequisites: '' }, original, all)
    expect(empty.ok && empty.changes.year).toBeNull()
    const ok = buildChanges({ name: 'A', year: ' 3 ', prerequisites: '' }, original, all)
    expect(ok.ok && ok.changes.year).toBe(3)
  })

  it('recorta el nombre', () => {
    const result = buildChanges({ name: '  Álgebra  ', year: '', prerequisites: '' }, original, all)
    expect(result.ok && result.changes.name).toBe('Álgebra')
  })

  it('reconoce una correlativa por código o por nombre (sin importar mayúsculas)', () => {
    const result = buildChanges(
      { name: 'A', year: '', prerequisites: '01\nanálisis i\nIngreso\n\n  ' },
      original,
      all,
    )
    expect(result.ok && result.changes.prerequisites).toEqual([
      { kind: 'subject', text: '01' },
      { kind: 'subject', text: 'análisis i' },
      { kind: 'unparsed', text: 'Ingreso' },
    ])
  })

  it('una materia no es correlativa de sí misma', () => {
    const result = buildChanges({ name: 'A', year: '', prerequisites: 'Análisis II' }, original, all)
    expect(result.ok && result.changes.prerequisites).toEqual([{ kind: 'unparsed', text: 'Análisis II' }])
  })

  it('vacío: sin dato sigue sin determinar; con correlativas previas pasa a ninguna', () => {
    const untouched = buildChanges({ name: 'A', year: '', prerequisites: '' }, original, all)
    expect(untouched.ok && untouched.changes.prerequisites).toBeNull()
    const had = subject({ prerequisites: [{ kind: 'unparsed', text: 'X' }] })
    const cleared = buildChanges({ name: 'A', year: '', prerequisites: '' }, had, [had])
    expect(cleared.ok && cleared.changes.prerequisites).toEqual([])
  })
})
