import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { describe, expect, it, vi } from 'vitest'
import type { Materia } from '../types/plan'
import { SubjectEditForm } from './SubjectEditForm'

const subject: Materia = {
  code: '01',
  name: 'Análisis I',
  activity_type: null,
  credits: '8.00',
  group: null,
  is_elective: false,
  year: null,
  reported_year: null,
  reported_term: null,
  origin: null,
  prerequisites: null,
  status: null,
}

function setup() {
  const onSave = vi.fn()
  const onCancel = vi.fn()
  const user = userEvent.setup()
  const view = render(
    <SubjectEditForm subject={subject} allSubjects={[subject]} onSave={onSave} onCancel={onCancel} />,
  )
  return { user, onSave, onCancel, ...view }
}

describe('SubjectEditForm', () => {
  it('abre con el foco en el nombre y los valores actuales', () => {
    setup()
    expect(screen.getByLabelText('Nombre')).toHaveFocus()
    expect(screen.getByLabelText('Nombre')).toHaveValue('Análisis I')
    expect(screen.getByLabelText('Año del plan (1 a 9)')).toHaveValue('')
    expect(screen.getByLabelText('Correlativas')).toHaveValue('')
  })

  it('guarda los tres campos corregidos', async () => {
    const { user, onSave } = setup()
    await user.clear(screen.getByLabelText('Nombre'))
    await user.type(screen.getByLabelText('Nombre'), 'Análisis Matemático I')
    await user.type(screen.getByLabelText('Año del plan (1 a 9)'), '1')
    await user.type(screen.getByLabelText('Correlativas'), 'Ingreso')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(onSave).toHaveBeenCalledWith({
      name: 'Análisis Matemático I',
      year: 1,
      prerequisites: [{ kind: 'unparsed', text: 'Ingreso' }],
    })
  })

  it('con el nombre vacío avisa, marca el campo, lo enfoca y no guarda', async () => {
    const { user, onSave } = setup()
    await user.clear(screen.getByLabelText('Nombre'))
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Nombre')).toBeInvalid()
    expect(screen.getByLabelText('Nombre')).toHaveAccessibleDescription('Escribí el nombre de la materia.')
    expect(screen.getByLabelText('Nombre')).toHaveFocus()
  })

  it('con un año inválido avisa y enfoca el año', async () => {
    const { user, onSave } = setup()
    await user.type(screen.getByLabelText('Año del plan (1 a 9)'), '15')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Año del plan (1 a 9)')).toBeInvalid()
    expect(screen.getByLabelText('Año del plan (1 a 9)')).toHaveFocus()
  })

  it('Enter en un campo guarda y Escape o "Cancelar" descartan', async () => {
    const { user, onSave, onCancel } = setup()
    await user.type(screen.getByLabelText('Año del plan (1 a 9)'), '2{Enter}')
    expect(onSave).toHaveBeenCalledTimes(1)
    await user.keyboard('{Escape}')
    expect(onCancel).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancel).toHaveBeenCalledTimes(2)
  })

  it('no tiene violaciones de accesibilidad, con y sin errores', async () => {
    const { user, container } = setup()
    expect(await axe(container)).toHaveNoViolations()
    await user.clear(screen.getByLabelText('Nombre'))
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
