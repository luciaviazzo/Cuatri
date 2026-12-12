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
  const selecting = state.status === 'selected'
  const view = reviewing ? 'review' : selecting ? 'confirm' : 'upload'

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
      <main
        className={`mx-auto flex w-full flex-1 flex-col px-4 py-8 text-left sm:px-6 sm:py-10 lg:px-8 ${
          reviewing ? 'max-w-5xl' : 'max-w-2xl'
        }`}
      >
        {/* Región viva siempre presente: los lectores solo anuncian cambios de una que ya existía. */}
        <div role="status" aria-live="polite" className="sr-only">
          {announcement}
        </div>

        <p className="text-sm font-medium text-ink-soft sm:text-base">{careerUploadCopy.eyebrow(step)}</p>
        <h1 className="mt-2 font-display text-2xl leading-tight font-extrabold tracking-tight text-rose-deep sm:text-3xl">
          {careerUploadCopy.title(view)}
        </h1>

        <div className="mt-8">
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
            {state.status === 'analyzing' ? (
              <div className="mt-8 rounded-2xl border border-control-border/40 bg-white p-4">
                <AnalyzingStatus slow={state.slow} />
              </div>
            ) : (
              <div className="mt-8 flex flex-col gap-8">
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
                  compact={selecting || state.status === 'error'}
                />
                {state.status === 'selected' && (
                  <>
                    <SelectedFile file={state.file} onChange={() => dropzone.current?.openPicker()} />
                    <div className="flex">
                      <PrimaryButton ref={analyzeButton} onClick={analyze} size="sm">
                        {careerUploadCopy.analyze}
                        <span aria-hidden="true" className="ml-2">
                          →
                        </span>
                      </PrimaryButton>
                    </div>
                  </>
                )}
                {!selecting && state.status !== 'error' && <DownloadGuide />}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
