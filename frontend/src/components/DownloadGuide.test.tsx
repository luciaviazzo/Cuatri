import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DownloadGuide } from './DownloadGuide'

describe('DownloadGuide', () => {
  it('es una región con el título como h2', () => {
    render(<DownloadGuide />)
    const heading = screen.getByRole('heading', {
      level: 2,
      name: '¿Cómo descargo el reporte desde el SIU Guaraní?',
    })
    expect(screen.getByRole('region', { name: heading.textContent ?? '' })).toBeInTheDocument()
  })

  it('tiene tres pasos numerados con título y explicación', () => {
    render(<DownloadGuide />)
    const steps = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(steps).toHaveLength(3)
    expect(steps[0]).toHaveTextContent('Entrá al SIU Guaraní')
    expect(steps[0]).toHaveTextContent('Iniciá sesión con tu usuario y contraseña de la facultad.')
    expect(steps[1]).toHaveTextContent('Andá a Reportes → Plan de estudios')
    expect(steps[1]).toHaveTextContent(
      'En el menú principal encontrás la sección Reportes. Dentro, elegí Plan de estudios.',
    )
    expect(steps[2]).toHaveTextContent('Descargá el reporte')
  })

  it('resalta en negrita las secciones del menú y no deja asteriscos', () => {
    render(<DownloadGuide />)
    const bold = [...document.querySelectorAll('strong')].map((node) => node.textContent)
    expect(bold).toEqual(['Reportes', 'Plan de estudios'])
    expect(document.body.textContent).not.toContain('**')
  })

  it('el último paso menciona que sirve el Excel además del PDF', () => {
    render(<DownloadGuide />)
    expect(screen.getByText(/elegí PDF o Excel \(\.xls\)/)).toBeInTheDocument()
  })

  it('los números y el ícono son decorativos y no hay controles', () => {
    const { container } = render(<DownloadGuide />)
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThanOrEqual(4)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('cada número usa un color pastel distinto', () => {
    const { container } = render(<DownloadGuide />)
    const circles = [...container.querySelectorAll('li span[aria-hidden="true"]')]
      .map((c) => c.className)
      .filter((c) => c.includes('rounded-full border-2'))
    expect(circles[0]).toContain('rainbow-rosa')
    expect(circles[1]).toContain('rainbow-verde')
    expect(circles[2]).toContain('rainbow-celeste')
  })
})
