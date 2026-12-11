import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Logo } from './Logo'

describe('Logo', () => {
  it('es la imagen /logo.svg con texto alternativo y tamaño declarado', () => {
    render(<Logo />)
    const logo = screen.getByRole('img', { name: 'Logo de Cuatri' })
    expect(logo).toHaveAttribute('src', '/logo.svg')
    expect(logo).toHaveAttribute('width', '72')
    expect(logo).toHaveAttribute('height', '72')
  })

  it('admite otro tamaño y declara el que se pide', () => {
    render(<Logo size={36} />)
    const logo = screen.getByRole('img', { name: 'Logo de Cuatri' })
    expect(logo).toHaveAttribute('width', '36')
    expect(logo).toHaveAttribute('height', '36')
  })

  it('puede ser decorativo cuando el nombre de la marca está al lado', () => {
    const { container } = render(<Logo decorative />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
  })
})
