export type LineaInvestigacion = 'info' | 'gestion' | 'mindfulness'
export type TipoCurso = 'permanente' | 'avanzada'

export interface Curso {
  id: string
  title: string
  description: string
  type: TipoCurso
  price: number
  duration: string
  modules: number
  hours: number
  cupo: { disponibles: number; total: number }
  linea: LineaInvestigacion
  syllabus: string[]
  instructor: string
  featured: boolean
}

export interface Usuario {
  id: string
  name: string
  email: string
  role: 'student' | 'admin'
  is_active: boolean
}

export interface Inscripcion {
  id: string
  user_id: string
  course_id: string
  status: 'pending' | 'paid' | 'active'
  payment_id?: string
}

export interface ProgresoLeccion {
  id: string
  user_id: string
  course_id: string
  module_id: number
  lesson_id: number
  completed: boolean
  last_access: string
  progress: number
}

export interface Credencial {
  id: string
  user_id: string
  course_id: string
  pdf_url: string
  issued_date: string
  credential_code: string
  tipo: 'provisional' | 'final'
}

export interface Leccion {
  id: number
  module_id: number
  title: string
  type: 'video' | 'texto' | 'quiz' | 'audio'
  duration: string
  completed?: boolean
  locked?: boolean
  progress?: number
}

export interface Modulo {
  id: number
  title: string
  lessons: Leccion[]
}

export const COLORES_LINEA = {
  info: { primary: '#3b82f6', light: '#dbeafe', dark: '#1d4ed8', text: 'text-linea-info', border: 'border-linea-info', bg: 'bg-linea-info/10', hover: 'hover:bg-linea-info/20' },
  gestion: { primary: '#14b8a6', light: '#ccfbf1', dark: '#0f766e', text: 'text-linea-gestion', border: 'border-linea-gestion', bg: 'bg-linea-gestion/10', hover: 'hover:bg-linea-gestion/20' },
  mindfulness: { primary: '#8b5cf6', light: '#ede9fe', dark: '#6d28d9', text: 'text-linea-mindfulness', border: 'border-linea-mindfulness', bg: 'bg-linea-mindfulness/10', hover: 'hover:bg-linea-mindfulness/20' },
} as const

export const NOMBRES_LINEA = {
  info: 'Información y Conocimiento',
  gestion: 'Gestión de Personas',
  mindfulness: 'Mindfulness y Holística Cuántica y Cósmica',
} as const
