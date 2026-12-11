import { careerUploadCopy } from '../pages/careerUploadCopy'
import type { PlanInfo } from '../types/plan'

interface ResultSummaryProps {
  info: PlanInfo
  total: number
  approved: number
}

/** Resumen del resultado: carrera, plan y versión (solo los que el archivo trae) y los totales. */
export function ResultSummary({ info, total, approved }: ResultSummaryProps) {
  const entries = [
    [careerUploadCopy.program, info.program],
    [careerUploadCopy.plan, info.plan],
    [careerUploadCopy.version, info.version],
  ].filter((entry): entry is [string, string] => entry[1] !== null)

  return (
    <div className="mt-4">
      {entries.length > 0 && (
        <dl className="flex flex-wrap gap-x-6 gap-y-1 text-ink-soft">
          {entries.map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 font-display text-base font-bold text-ink">
        {careerUploadCopy.found(total, approved)}
      </p>
      {/* Refuerzo visual del avance; el dato ya está en el texto de arriba. */}
      <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-rainbow-verde-bg/50">
        <div
          className="h-full rounded-full bg-rainbow-verde-border"
          style={{ width: `${total > 0 ? Math.round((approved / total) * 100) : 0}%` }}
        />
      </div>
    </div>
  )
}
