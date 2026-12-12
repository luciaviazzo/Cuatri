const base =
  'inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-rose-deep px-6 py-3 font-display text-base font-bold transition-[background-color] sm:px-8 sm:py-4 sm:text-lg'

/** Acción principal: relleno rosa empolvado, texto principal (6,2:1) y borde rosa profundo. */
export const primaryButtonClass = `${base} bg-rose-powder text-ink hover:bg-rose-powder/70`

/** Variante compacta de la acción secundaria. */
export const secondaryButtonSmClass =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-control-border bg-white px-5 py-2 font-display text-sm font-bold text-ink hover:bg-cream sm:text-base'

/** Variante compacta de la acción principal (alto táctil de 44 px). */
export const primaryButtonSmClass =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border-2 border-rose-deep bg-rose-powder px-5 py-2 font-display text-sm font-bold text-ink transition-[background-color] hover:bg-rose-powder/70 sm:text-base'

/** Acción secundaria: fondo blanco y texto rosa profundo (6,6:1). */
export const secondaryButtonClass = `${base} bg-white text-rose-deep hover:bg-rose-powder/30`
