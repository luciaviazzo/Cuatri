import { Link } from 'react-router'
import { careerUploadCopy } from '../pages/careerUploadCopy'
import { homeCopy } from '../pages/homeCopy'
import { Logo } from './Logo'

/** Encabezado de las pantallas internas: marca (lleva al inicio) y enlace "← Volver". */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-control-border/40 bg-white">
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label={careerUploadCopy.brandHome}
          className="flex items-center gap-3 rounded-lg"
        >
          <Logo size={36} decorative />
          <span aria-hidden="true" className="font-display text-xl font-bold text-rose-deep">
            {homeCopy.brand}
          </span>
        </Link>
        <Link to="/" className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-ink hover:text-rose-deep">
          <span aria-hidden="true">← </span>
          {careerUploadCopy.back}
        </Link>
      </div>
    </header>
  )
}
