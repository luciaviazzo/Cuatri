import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Materia } from '../types/plan'
import { SubjectItem } from './SubjectItem'

const base: Materia = {
  code: '80000',
  name: 'Lectura y Escritura Académica',
  activity_type: 'Materia',
  credits: '10.00',
  group: 'Ciclo Introductorio',
  is_elective: false,
  year: null,
  reported_year: null,
  reported_term: null,
  origin: 'Promoción',
  prerequisites: null,
  status: { kind: 'approved', grade: '9', condition: 'Promocionado', text: null },
}

function renderItem(subject: Materia) {
  return render(
    <ul>
      <SubjectItem subject={subject} />
    </ul>,
  )
}

describe('SubjectItem', () => {
  it('muestra código, nombre y créditos formateados', () => {
    renderItem(base)
    expect(screen.getByText('80000')).toBeInTheDocument()
    expect(screen.getByText('Lectura y Escritura Académica')).toBeInTheDocument()
    expect(screen.getByText('10 créditos')).toBeInTheDocument()
  })

  it('una aprobada muestra la nota en un chip', () => {
    renderItem(base)
    expect(screen.getByText('Aprobada · nota 9')).toBeInTheDocument()
  })

  it('sin estado muestra "Sin estado"', () => {
    renderItem({ ...base, status: null })
    expect(screen.getByText('Sin estado')).toBeInTheDocument()
  })

  it('en curso y estado literal no interpretado se muestran sin convertirlos', () => {
    const { unmount } = renderItem({
      ...base,
      status: { kind: 'in_progress', grade: null, condition: null, text: null },
    })
    expect(screen.getByText('En curso')).toBeInTheDocument()
    unmount()
    renderItem({
      ...base,
      status: { kind: 'unparsed', grade: null, condition: null, text: '2 (Desaprobado)' },
    })
    expect(screen.getByText('2 (Desaprobado)')).toBeInTheDocument()
    expect(screen.queryByText(/Aprobada/)).not.toBeInTheDocument()
  })

  it('una optativa lleva su chip', () => {
    renderItem({ ...base, is_elective: true })
    expect(screen.getByText('Optativa')).toBeInTheDocument()
  })

  it('una materia que no es optativa no lleva el chip', () => {
    renderItem(base)
    expect(screen.queryByText('Optativa')).not.toBeInTheDocument()
  })

  it('los datos ausentes figuran como "sin dato", no vacíos ni inventados', () => {
    renderItem({ ...base, code: null, credits: null })
    expect(screen.getAllByText('sin dato').length).toBeGreaterThanOrEqual(2)
  })

  it('créditos con decimales usan coma', () => {
    renderItem({ ...base, credits: '4.50' })
    expect(screen.getByText('4,5 créditos')).toBeInTheDocument()
  })

  it('sin onSave no ofrece editar', () => {
    renderItem(base)
    expect(screen.queryByRole('button', { name: /Editar/ })).not.toBeInTheDocument()
  })

  it('muestra el año y las correlativas cuando tienen valor, y nada si están sin determinar', () => {
    const { unmount } = renderItem(base)
    expect(screen.queryByText(/Correlativas/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Año/)).not.toBeInTheDocument()
    unmount()
    renderItem({
      ...base,
      year: 2,
      prerequisites: [
        { kind: 'subject', text: 'A' },
        { kind: 'unparsed', text: 'Ingreso' },
      ],
    })
    expect(screen.getByText('10 créditos · Año 2')).toBeInTheDocument()
    expect(screen.getByText('Correlativas: A, Ingreso')).toBeInTheDocument()
  })

  it('correlativas vacías (ya cargadas) se muestran como "ninguna"', () => {
    renderItem({ ...base, prerequisites: [] })
    expect(screen.getByText('Correlativas: ninguna')).toBeInTheDocument()
  })

  it('el lápiz abre el mini-formulario; guardar aplica y devuelve el foco al lápiz', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    render(
      <ul>
        <SubjectItem subject={base} allSubjects={[base]} onSave={onSave} />
      </ul>,
    )
    await user.click(screen.getByRole('button', { name: 'Editar Lectura y Escritura Académica' }))
    expect(screen.getByLabelText('Nombre')).toHaveFocus()
    await user.type(screen.getByLabelText('Año del plan (1 a 9)'), '1')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ year: 1 }))
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Editar Lectura y Escritura Académica' })).toHaveFocus()
  })

  it('cancelar cierra sin guardar y devuelve el foco al lápiz', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    render(
      <ul>
        <SubjectItem subject={base} allSubjects={[base]} onSave={onSave} />
      </ul>,
    )
    await user.click(screen.getByRole('button', { name: 'Editar Lectura y Escritura Académica' }))
    await user.keyboard('{Escape}')
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Editar Lectura y Escritura Académica' })).toHaveFocus()
  })
})
