import { homeCopy } from '../pages/homeCopy'

interface LogoProps {
  /** Lado en píxeles. Con el tamaño por defecto (72) se ajusta en pantallas chicas. */
  size?: number
  /** Si el nombre de la marca ya está al lado, la imagen es solo decorativa. */
  decorative?: boolean
}

/** Logo de Cuatri. El tamaño se declara para evitar saltos de layout al cargar. */
export function Logo({ size = 72, decorative = false }: LogoProps) {
  const responsive = size === 72
  return (
    <img
      src="/logo.svg"
      alt={decorative ? '' : homeCopy.logoAlt}
      width={size}
      height={size}
      className={responsive ? 'size-14 sm:size-[72px]' : undefined}
      style={responsive ? undefined : { width: size, height: size }}
    />
  )
}
