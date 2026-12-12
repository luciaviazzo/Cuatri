import type { ExtractionErrorCode } from '../types/extraction'

const plural = (count: number, one: string, many: string) => (count === 1 ? one : many)

/** Textos de la pantalla "Cargá tu carrera" (specs/003-career-upload/contracts/ui-contract.md). */
export const careerUploadCopy = {
  title: (view: 'upload' | 'confirm' | 'review') =>
    ({
      upload: 'Subí el plan de estudios',
      confirm: 'Confirmá el archivo',
      review: 'Revisá tu plan de estudios',
    })[view],
  eyebrow: (step: number) => `Paso ${step} de 3`,
  stagesLabel: 'Etapas',
  stages: ['Subir plan', 'Revisar', 'Listo'],
  stageDone: ' (completada)',
  brandHome: 'Cuatri, ir al inicio',
  back: 'Volver',
  dropzoneTitle: 'Subí el reporte del plan de estudios',
  dropzoneText: 'Arrastrá el archivo acá o hacé click para seleccionarlo',
  dropzoneHint: 'PDF o Excel (.xls) · hasta 10 MB',
  chooseFile: 'Elegir archivo',
  guide: {
    title: '¿Cómo descargo el reporte desde el SIU Guaraní?',
    close: 'Cerrar',
    gotIt: 'Entendido',
    steps: [
      {
        title: 'Entrá al SIU Guaraní',
        text: 'Iniciá sesión con tu usuario y contraseña de la facultad.',
      },
      {
        title: 'Andá a Reportes → Plan de estudios',
        text: 'En el menú principal encontrás la sección **Reportes**. Dentro, elegí **Plan de estudios**.',
      },
      {
        title: 'Descargá el reporte',
        text: 'Usá el botón de descarga y elegí PDF o Excel (.xls). Si no hay botón, imprimí la página como PDF desde el navegador.',
      },
    ],
  },
  dropActive: 'Soltá el archivo acá',
  changeFile: 'Cambiar archivo',
  analyze: 'Analizar mi plan',
  multipleDropped: (count: number) => `Soltaste ${count} archivos. Elegí cuál querés analizar:`,
  analyzing: 'Analizando tu plan…',
  slow: 'Esto está tardando un poco más de lo normal. ¡Ya casi!',

  resultTitle: 'Esto es lo que encontramos',
  program: 'Carrera',
  plan: 'Plan',
  version: 'Versión',
  found: (count: number, approved: number) =>
    `${count} ${plural(count, 'materia detectada', 'materias detectadas')} · ${approved} ${plural(approved, 'aprobada', 'aprobadas')}`,
  announce: (count: number, approved: number) =>
    `${count} ${plural(count, 'materia detectada', 'materias detectadas')}, ${approved} ${plural(approved, 'aprobada', 'aprobadas')}`,
  noModule: 'Sin módulo',
  moduleHeading: (name: string, count: number) => `${name} (${count})`,
  credits: (value: string) => `${value} créditos`,
  noData: 'sin dato',
  optional: 'Optativa',
  approved: (grade: string | null) => (grade ? `Aprobada · nota ${grade}` : 'Aprobada'),
  inProgress: 'En curso',
  noStatus: 'Sin estado',
  undeterminedNote:
    'El año del plan y las correlativas figuran como «sin determinar» porque el archivo no los trae. Podés completarlos o corregir cualquier dato con el lápiz de cada materia.',
  reviewNotice:
    'Este resultado es solo para revisar y todavía no se guarda. Si salís o recargás, vas a tener que volver a subir el archivo.',

  year: (year: number) => `Año ${year}`,
  prerequisites: (list: string) => `Correlativas: ${list}`,
  noPrerequisites: 'Correlativas: ninguna',
  edit: {
    button: (name: string) => `Editar ${name}`,
    formLabel: (name: string) => `Editar ${name}`,
    nameLabel: 'Nombre',
    yearLabel: 'Año del plan (1 a 9)',
    prerequisitesLabel: 'Correlativas',
    prerequisitesHelp: 'Una por línea, con el código o el nombre de la materia.',
    save: 'Guardar',
    cancel: 'Cancelar',
    updated: (name: string) => `Materia actualizada: ${name}`,
    errors: {
      name: 'Escribí el nombre de la materia.',
      year: 'El año tiene que ser un número entero del 1 al 9.',
    },
  },
  chooseOther: 'Probar con otro archivo',
  retry: 'Reintentar',
  errors: {
    invalid_file:
      'Ese archivo no parece un PDF ni un Excel (.xls) válido. Probá con el reporte «Plan de estudios» tal como lo descargaste.',
    empty_file: 'El archivo no tiene contenido. Elegí otro.',
    file_too_large: 'El archivo pesa más de 10 MB. Elegí uno más liviano.',
    no_subjects_found:
      'El archivo se leyó correctamente, pero no encontramos ninguna materia reconocible. Esto puede pasar si está escaneado como imagen, tiene un formato muy distinto al habitual, o no corresponde a un plan de estudios.',
    service_unavailable:
      'No pudimos conectarnos con el servicio. Revisá tu conexión y probá de nuevo en un momento.',
  } satisfies Record<ExtractionErrorCode, string>,
  errorTitles: {
    invalid_file: 'No pudimos leer este archivo',
    empty_file: 'El archivo está vacío',
    file_too_large: 'El archivo pesa demasiado',
    no_subjects_found: 'No pudimos detectar materias en este archivo',
    service_unavailable: 'No pudimos conectarnos con el servicio',
  } satisfies Record<ExtractionErrorCode, string>,
} as const
