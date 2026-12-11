import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from './SiteHeader'

function renderHeader() {
  return render(
    <MemoryRouter initialEntries={['/cargar-carrera']}>
      <Routes>
        <Route path="/" element={<p>INICIO</p>} />
        <Route path="/cargar-carrera" element={<SiteHeader />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('SiteHeader', () => {
  it('es el encabezado de la página (banner) con la marca y "Volver"', () => {
    renderHeader()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cuatri, ir al inicio' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Volver' })).toHaveAttribute('href', '/')
  })

  it('el logo es decorativo: no duplica el nombre de la marca', () => {
    renderHeader()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('la flecha es solo visual y no forma parte del nombre del enlace', () => {
    renderHeader()
    expect(screen.getByRole('link', { name: 'Volver' })).not.toHaveAccessibleName('← Volver')
  })

  it.each(['Cuatri, ir al inicio', 'Volver'])('"%s" lleva al inicio', async (name) => {
    renderHeader()
    await userEvent.click(screen.getByRole('link', { name }))
    expect(screen.getByText('INICIO')).toBeInTheDocument()
  })
})
