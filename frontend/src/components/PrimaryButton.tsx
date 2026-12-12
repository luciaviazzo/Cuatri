import type { ReactNode, Ref } from 'react'
import { primaryButtonClass, primaryButtonSmClass } from './buttonStyles'

interface PrimaryButtonProps {
  onClick: () => void
  children: ReactNode
  ref?: Ref<HTMLButtonElement>
  disabled?: boolean
  /** `sm` = botón compacto. */
  size?: 'md' | 'sm'
}

/** Botón principal de una pantalla: relleno rosa empolvado y borde rosa profundo (3:1 sobre el fondo). */
export function PrimaryButton({ onClick, children, ref, disabled, size = 'md' }: PrimaryButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${size === 'sm' ? primaryButtonSmClass : primaryButtonClass} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </button>
  )
}
