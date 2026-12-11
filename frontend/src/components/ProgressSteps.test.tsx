import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProgressSteps } from './ProgressSteps'

describe('ProgressSteps', () => {
  it('muestra las tres etapas en una lista ordenada', () => {
    render(<ProgressSteps current={1} />)
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent('Subir plan')
    expect(items[1]).toHaveTextContent('Revisar')
    expect(items[2]).toHaveTextContent('Listo')
    expect(screen.getByRole('list', { name: 'Etapas' })).toBeInTheDocument()
  })

  it('marca la etapa actual con aria-current="step"', () => {
    render(<ProgressSteps current={2} />)
    const current = screen.getAllByRole('listitem').filter((i) => i.getAttribute('aria-current') === 'step')
    expect(current).toHaveLength(1)
    expect(current[0]).toHaveTextContent('Revisar')
  })

  it('la etapa 1 está actual y las otras pendientes', () => {
    render(<ProgressSteps current={1} />)
    const [first, second, third] = screen.getAllByRole('listitem')
    expect(first).toHaveAttribute('aria-current', 'step')
    expect(second).not.toHaveAttribute('aria-current')
    expect(third).not.toHaveAttribute('aria-current')
  })

  it('las etapas completadas se distinguen visual y para lectores de pantalla', () => {
    render(<ProgressSteps current={2} />)
    const [first] = screen.getAllByRole('listitem')
    expect(first).toHaveTextContent('Subir plan (completada)')
    expect(first.querySelector('[aria-hidden="true"]')?.textContent).toBe('✓')
  })

  it('los números y las líneas son decorativos y los pasos no son interactivos', () => {
    const { container } = render(<ProgressSteps current={1} />)
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThanOrEqual(3)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
