import type { Listing } from '../types'

export function formatPrice(listing: Listing) {
  const formatted = listing.price.toLocaleString('en-CA')
  return listing.status === 'rent' ? `$${formatted}/mo` : `$${formatted}`
}

export function formatBeds(beds: number) {
  return beds === 0 ? 'Studio' : `BD ${beds}`
}
