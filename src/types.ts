export type ListingStatus = 'sale' | 'rent'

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

export interface Listing {
  id: string
  lot: string
  coords: string
  title: string
  address: string
  neighborhood: string
  status: ListingStatus
  price: number
  beds: number
  baths: number
  sqft: number
  yearBuilt: number
  surveyed: string
  description: string
  longDescription: string
  features: string[]
  sketch: SketchType
  featured?: boolean
}
