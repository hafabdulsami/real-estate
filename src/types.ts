export type ProjectCategory = 'web' | 'product' | 'brand'

export type SketchType =
  | 'gable'
  | 'loft'
  | 'corner'
  | 'bungalow'
  | 'flat'
  | 'riverside'
  | 'georgian'
  | 'townhouse'
  | 'studio'
  | 'family'
  | 'condo'
  | 'cottage'

export interface Project {
  id: string
  code: string
  location: string
  title: string
  client: string
  role: string
  category: ProjectCategory
  year: number
  duration: string
  stack: string[]
  description: string
  longDescription: string
  highlights: string[]
  sketch: SketchType
  featured?: boolean
}
