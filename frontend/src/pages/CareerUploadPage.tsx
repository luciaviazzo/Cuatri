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
    <div className="flex min-h-dvh flex-col">
      <RainbowStripe />
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-5 text-left sm:px-6 sm:py-6 lg:px-8">
        {/* Región viva siempre presente: los lectores solo anuncian cambios de una que ya existía. */}
        <div role="status" aria-live="polite" className="sr-only">
          {announcement}
        </div>

        <p className="text-sm font-semibold text-ink">{careerUploadCopy.eyebrow(step)}</p>
        <h1 className="mt-1 font-display text-2xl leading-tight font-extrabold tracking-tight text-ink sm:text-3xl">
          {careerUploadCopy.titleLead}{' '}
          <span className="text-rose-deep">{careerUploadCopy.titleAccent}</span>
        </h1>

        <div className="mt-3 max-w-2xl">
          <ProgressSteps current={step} />
        </div>

        {reviewing ? (
          <section className="mt-8">
            <h2
              ref={resultTitle}
              tabIndex={-1}
              className="font-display text-xl font-bold text-rose-deep focus:outline-none"
            >
              {careerUploadCopy.resultTitle}
            </h2>
            <ResultSummary
              info={state.result.plan_info}
              total={state.result.subjects.length}
              approved={countApproved(state.result.subjects)}
            />
            <div className="md:grid md:grid-cols-2 md:gap-4">
              <UndeterminedNote />
              <ReviewNotice />
            </div>
            {groupByModule(state.result.subjects).map((group) => (
              <ModuleSection
                key={group.name ?? '__sin_modulo__'}
                name={group.name}
                subjects={group.subjects}
              />
            ))}
            {/* Barra fija abajo (desde tablet; en celular ocuparía demasiado alto): con 60 materias las acciones siguen a mano sin recorrer toda la lista. */}
            <div className="mt-10 flex flex-col gap-3 sm:sticky sm:bottom-3 sm:flex-row sm:flex-wrap sm:rounded-xl sm:border sm:border-control-border/40 sm:bg-cream sm:p-3 sm:shadow-md">
              <PrimaryButton onClick={loadAnother}>{careerUploadCopy.loadAnother}</PrimaryButton>
              <ButtonLink to="/" variant="secondary">
                {careerUploadCopy.backHome}
              </ButtonLink>
            </div>
          </section>
        ) : (
          <>
            <p className="mt-4 max-w-2xl text-sm text-ink-soft sm:text-base">{careerUploadCopy.intro}</p>
            {state.status === 'analyzing' ? (
              <div className="mt-6 rounded-2xl border border-control-border/40 bg-white p-4">
                <AnalyzingStatus slow={state.slow} />
              </div>
            ) : (
              <div className="mt-4 flex flex-1 flex-col gap-4">
                {state.status === 'error' && (
                  <ErrorMessage
                    ref={errorBox}
                    code={state.code}
                    canRetry={state.canRetry}
                    onChooseOther={() => dropzone.current?.openPicker()}
                    onRetry={retry}
                  />
                )}
                {/* Con un archivo elegido se oculta el área de carga: queda "Cambiar archivo". */}
                <FileDropzone
                  ref={dropzone}
                  onFileSelected={selectFile}
                  compact={state.status === 'selected'}
                />
                {state.status === 'selected' && (
                  <div className="flex flex-1 flex-col justify-center gap-4 rounded-2xl border-2 border-rainbow-verde-border bg-rainbow-verde-bg/30 p-5 sm:p-8">
                    <SelectedFile file={state.file} onChange={() => dropzone.current?.openPicker()} />
                    <div className="flex flex-col sm:flex-row sm:justify-center">
                      <PrimaryButton ref={analyzeButton} onClick={analyze}>
                        {careerUploadCopy.analyze}
                      </PrimaryButton>
                    </div>
                  </div>
                )}
                <DownloadGuide />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
