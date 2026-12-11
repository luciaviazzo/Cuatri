import { useEffect, useRef } from 'react'
import { AnalyzingStatus } from '../components/AnalyzingStatus'
import { ButtonLink } from '../components/ButtonLink'
import { DownloadGuide } from '../components/DownloadGuide'
import { ErrorMessage } from '../components/ErrorMessage'
import { FileDropzone, type FileDropzoneHandle } from '../components/FileDropzone'
import { ModuleSection } from '../components/ModuleSection'
import { PrimaryButton } from '../components/PrimaryButton'
import { ProgressSteps } from '../components/ProgressSteps'
import { RainbowStripe } from '../components/RainbowStripe'
import { ResultSummary } from '../components/ResultSummary'
import { ReviewNotice } from '../components/ReviewNotice'
import { SelectedFile } from '../components/SelectedFile'
import { SiteHeader } from '../components/SiteHeader'
import { UndeterminedNote } from '../components/UndeterminedNote'
import { usePlanExtraction } from '../hooks/usePlanExtraction'
import { useBlockWindowDrop } from '../hooks/useBlockWindowDrop'
import { useWarmUp } from '../hooks/useWarmUp'
import { countApproved, groupByModule } from '../utils/groupByModule'
import { careerUploadCopy } from './careerUploadCopy'

const HAZE = `linear-gradient(to bottom, ${['rosa', 'durazno', 'amarillo', 'verde', 'celeste', 'violeta']
  .map((name) => `var(--color-rainbow-${name}-bg)`)
  .join(', ')}, transparent)`

/** Pantalla "Cargá tu carrera": subir el plan, analizarlo y revisar las materias detectadas. */
export function CareerUploadPage() {
  const { state, selectFile, analyze, retry, reset } = usePlanExtraction()
  const dropzone = useRef<FileDropzoneHandle>(null)
  const resultTitle = useRef<HTMLHeadingElement>(null)
  const errorBox = useRef<HTMLDivElement>(null)
  const analyzeButton = useRef<HTMLButtonElement>(null)
  const focusPickerAfterReset = useRef(false)

  useWarmUp()
  useBlockWindowDrop()

  // Al terminar el análisis el foco pasa al resultado o al mensaje de error: quien usa teclado o
  // lector de pantalla no se queda en un elemento que ya no existe.
  useEffect(() => {
    if (state.status === 'success') resultTitle.current?.focus()
    if (state.status === 'error') errorBox.current?.focus()
  }, [state.status])

  // Con un archivo listo el foco va a "Analizar mi plan": es el siguiente paso natural.
  const selectedFile = state.status === 'selected' ? state.file : null
  useEffect(() => {
    if (selectedFile !== null) analyzeButton.current?.focus()
  }, [selectedFile])

  useEffect(() => {
    if (state.status === 'idle' && focusPickerAfterReset.current) {
      focusPickerAfterReset.current = false
      dropzone.current?.focusChooseButton()
    }
  }, [state.status])

  const loadAnother = () => {
    focusPickerAfterReset.current = true
    reset()
  }

  const reviewing = state.status === 'success'
  const step = reviewing ? 2 : 1

  const announcement =
    state.status === 'analyzing'
      ? state.slow
        ? `${careerUploadCopy.analyzing} ${careerUploadCopy.slow}`
        : careerUploadCopy.analyzing
      : state.status === 'success'
        ? careerUploadCopy.announce(
            state.result.subjects.length,
            countApproved(state.result.subjects),
          )
        : ''

  return (
    <>
      <RainbowStripe />
      <div className="relative">
        {/* Neblina arcoíris del home: solo detrás del encabezado, se desvanece antes del contenido. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36"
          style={{ background: HAZE }}
        />
        <SiteHeader />
      </div>
      <main className="relative mx-auto w-full max-w-2xl px-4 py-8 text-left sm:px-6 sm:py-10">
        {/* Región viva siempre presente: los lectores solo anuncian cambios de una que ya existía. */}
        <div role="status" aria-live="polite" className="sr-only">
          {announcement}
        </div>

        <p className="text-sm font-semibold text-ink">{careerUploadCopy.eyebrow(step)}</p>
        <h1 className="mt-1 font-display text-3xl leading-tight font-extrabold tracking-tight text-ink sm:text-5xl">
          {careerUploadCopy.titleLead}{' '}
          <span className="text-rose-deep">{careerUploadCopy.titleAccent}</span>
        </h1>

        <div className="mt-5">
          <ProgressSteps current={step} />
        </div>

        {reviewing ? (
          <section className="mt-8">
            <h2
              ref={resultTitle}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-rose-deep focus:outline-none"
            >
              {careerUploadCopy.resultTitle}
            </h2>
            <ResultSummary
              info={state.result.plan_info}
              total={state.result.subjects.length}
              approved={countApproved(state.result.subjects)}
            />
            <UndeterminedNote />
            <ReviewNotice />
            {groupByModule(state.result.subjects).map((group) => (
              <ModuleSection
                key={group.name ?? '__sin_modulo__'}
                name={group.name}
                subjects={group.subjects}
              />
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <PrimaryButton onClick={loadAnother}>{careerUploadCopy.loadAnother}</PrimaryButton>
              <ButtonLink to="/" variant="secondary">
                {careerUploadCopy.backHome}
              </ButtonLink>
            </div>
          </section>
        ) : (
          <>
            <p className="mt-6 text-base text-ink-soft sm:text-lg">{careerUploadCopy.intro}</p>
            {state.status === 'analyzing' ? (
              <div className="mt-6 rounded-2xl border border-control-border/40 bg-white p-4">
                <AnalyzingStatus slow={state.slow} />
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {state.status === 'error' && (
                  <ErrorMessage
                    ref={errorBox}
                    code={state.code}
                    canRetry={state.canRetry}
                    onChooseOther={() => dropzone.current?.openPicker()}
                    onRetry={retry}
                  />
                )}
                <FileDropzone ref={dropzone} onFileSelected={selectFile} />
                {state.status === 'selected' && (
                  <>
                    <SelectedFile file={state.file} onChange={() => dropzone.current?.openPicker()} />
                    <PrimaryButton ref={analyzeButton} onClick={analyze}>
                      {careerUploadCopy.analyze}
                    </PrimaryButton>
                  </>
                )}
                <div className="pt-4">
                  <DownloadGuide />
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </>
  )
}
