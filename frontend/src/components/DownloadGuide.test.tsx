import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { DownloadGuide } from './DownloadGuide'

const TITLE = '¿Cómo descargo el reporte desde el SIU Guaraní?'

async function openGuide() {
  const user = userEvent.setup()
  render(<DownloadGuide />)
  await user.click(screen.getByRole('button', { name: TITLE }))
  return user
}

describe('DownloadGuide (modal)', () => {
  it('al principio solo muestra el botón que la abre, sin la ventana', () => {
    render(<DownloadGuide />)
    const trigger = screen.getByRole('button', { name: TITLE })
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('al abrirla muestra un diálogo modal con el título como h2', async () => {
    await openGuide()
    const dialog = screen.getByRole('dialog', { name: TITLE })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getByRole('heading', { level: 2, name: TITLE })).toBeInTheDocument()
  })

  it('tiene tres pasos numerados con título y explicación', async () => {
    await openGuide()
    const steps = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(steps).toHaveLength(3)
    expect(steps[0]).toHaveTextContent('Entrá al SIU Guaraní')
    expect(steps[0]).toHaveTextContent('Iniciá sesión con tu usuario y contraseña de la facultad.')
    expect(steps[1]).toHaveTextContent('Andá a Reportes → Plan de estudios')
    expect(steps[2]).toHaveTextContent('Descargá el reporte')
    expect(screen.getByText(/elegí PDF o Excel \(\.xls\)/)).toBeInTheDocument()
  })

  it('cada número usa un color pastel distinto', async () => {
    await openGuide()
    const circles = [...document.querySelectorAll('li > span[aria-hidden="true"]')].map((c) => c.className)
    expect(circles[0]).toContain('rainbow-rosa')
    expect(circles[1]).toContain('rainbow-verde')
    expect(circles[2]).toContain('rainbow-celeste')
  })

  it('al abrir, el foco va al botón de cerrar', async () => {
    await openGuide()
    expect(screen.getByRole('button', { name: 'Cerrar' })).toHaveFocus()
  })

  it('se cierra con Escape y devuelve el foco al botón que la abrió', async () => {
    const user = await openGuide()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: TITLE })).toHaveFocus()
  })

  it('se cierra con "Cerrar", con "Entendido" y al tocar el fondo', async () => {
    const user = await openGuide()
    await user.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: TITLE }))
    await user.click(screen.getByRole('button', { name: 'Entendido' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: TITLE }))
    await user.click(screen.getByRole('dialog').parentElement as HTMLElement)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('tocar dentro de la ventana no la cierra', async () => {
    const user = await openGuide()
    await user.click(screen.getByText('Entrá al SIU Guaraní'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('el foco queda atrapado dentro mientras está abierta', async () => {
    const user = await openGuide()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Entendido' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Cerrar' })).toHaveFocus()
    await user.tab({ shift: true })
    expect(screen.getByRole('button', { name: 'Entendido' })).toHaveFocus()
  })

  it('bloquea el scroll del fondo mientras está abierta y lo libera al cerrar', async () => {
    const user = await openGuide()
    expect(document.body.style.overflow).toBe('hidden')
    await user.keyboard('{Escape}')
    expect(document.body.style.overflow).not.toBe('hidden')
  })
})
