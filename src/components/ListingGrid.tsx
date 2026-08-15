import { useMemo, useState } from 'react'
import type { Listing, ListingStatus } from '../types'
import { ListingCard } from './ListingCard'
import { useFavorites } from '../context/FavoritesContext'

type StatusFilter = 'all' | ListingStatus
type SortKey = 'price-asc' | 'price-desc' | 'sqft-desc' | 'beds-desc'

type Props = {
  listings: Listing[]
  savedOnly?: boolean
}

export function ListingGrid({ listings, savedOnly = false }: Props) {
  const { favorites } = useFavorites()
  const [status, setStatus] = useState<StatusFilter>('all')
  const [query, setQuery] = useState('')
  const [beds, setBeds] = useState('any')
  const [sort, setSort] = useState<SortKey>('price-asc')
  const [showSaved, setShowSaved] = useState(savedOnly)

  const saleCount = listings.filter((listing) => listing.status === 'sale').length
  const rentCount = listings.filter((listing) => listing.status === 'rent').length

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const minBeds = beds === 'any' ? 0 : Number(beds)

    const next = listings.filter((listing) => {
      if (showSaved && !favorites.includes(listing.id)) return false
      if (status !== 'all' && listing.status !== status) return false
      if (listing.beds < minBeds) return false
      if (!needle) return true
      return [listing.title, listing.address, listing.neighborhood, listing.lot]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    })

    next.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'sqft-desc') return b.sqft - a.sqft
      return b.beds - a.beds
    })

    return next
  }, [beds, favorites, listings, query, showSaved, sort, status])

  return (
    <>
      <div className="toolbar">
        <div className="filters">
          <button
            className={`filter-btn ${status === 'all' ? 'active' : ''}`}
            type="button"
            onClick={() => setStatus('all')}
          >
            ALL ({listings.length})
          </button>
          <button
            className={`filter-btn ${status === 'sale' ? 'active' : ''}`}
            type="button"
            onClick={() => setStatus('sale')}
          >
            FOR SALE ({saleCount})
          </button>
          <button
            className={`filter-btn ${status === 'rent' ? 'active' : ''}`}
            type="button"
            onClick={() => setStatus('rent')}
          >
            FOR RENT ({rentCount})
          </button>
        </div>
        <div className="search-row">
          <input
            type="search"
            placeholder="Search by name, street, or neighbourhood"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select value={beds} onChange={(event) => setBeds(event.target.value)}>
            <option value="any">Any bedrooms</option>
            <option value="1">1+ bedrooms</option>
            <option value="2">2+ bedrooms</option>
            <option value="3">3+ bedrooms</option>
            <option value="4">4+ bedrooms</option>
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="sqft-desc">Largest first</option>
            <option value="beds-desc">Most bedrooms</option>
          </select>
          <button
            type="button"
            className={`fav-toggle ${showSaved ? 'active' : ''}`}
            onClick={() => setShowSaved((value) => !value)}
          >
            SAVED ({favorites.length})
          </button>
        </div>
      </div>

      <div className="listing-grid" id="listingGrid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No listings match</h3>
            <p>Try another filter, or clear saved-only view.</p>
          </div>
        ) : (
          filtered.map((listing) => <ListingCard key={listing.id} listing={listing} />)
        )}
      </div>
    </>
  )
}
