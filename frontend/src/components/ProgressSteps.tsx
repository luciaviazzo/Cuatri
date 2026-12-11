import { careerUploadCopy } from '../pages/careerUploadCopy'

interface ProgressStepsProps {
  /** Etapa actual: 1 = subir, 2 = revisar, 3 = listo (todavía no alcanzable). */
  current: 1 | 2 | 3
}

const circle = {
  done: 'border-rainbow-verde-border bg-rainbow-verde-bg text-rainbow-verde-text',
  current: 'border-rose-deep bg-rose-powder text-ink',
  todo: 'border-control-border bg-white text-ink-soft',
} as const

/** Indicador de las tres etapas del flujo; la actual lleva `aria-current="step"`. */
export function ProgressSteps({ current }: ProgressStepsProps) {
  return (
    <ol aria-label={careerUploadCopy.stagesLabel} className="flex">
      {careerUploadCopy.stages.map((label, index) => {
        const step = index + 1
        const state = step < current ? 'done' : step === current ? 'current' : 'todo'
        return (
          <li
            key={label}
            aria-current={state === 'current' ? 'step' : undefined}
            className="relative flex-1 text-center"
          >
            <span
              aria-hidden="true"
              className={`mx-auto grid size-8 place-items-center rounded-full border-2 text-sm font-bold ${circle[state]}`}
            >
              {state === 'done' ? '✓' : step}
            </span>
            <span
              className={`mt-1 block text-xs sm:text-sm ${
                state === 'todo' ? 'text-ink-soft' : 'font-bold text-ink'
              }`}
            >
              {label}
              {state === 'done' && <span className="sr-only">{careerUploadCopy.stageDone}</span>}
            </span>
            {step < careerUploadCopy.stages.length && (
              <span
                aria-hidden="true"
                className="absolute top-4 left-[calc(50%+1.25rem)] h-0.5 w-[calc(100%-2.5rem)] bg-control-border/40"
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
