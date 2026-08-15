import { Link, useNavigate } from 'react-router-dom'
import type { Listing } from '../types'
import { useFavorites } from '../context/FavoritesContext'
import { formatBeds, formatPrice } from '../lib/format'
import { HouseSketch } from './HouseSketch'

type Props = {
  listing: Listing
}

export function ListingCard({ listing }: Props) {
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(listing.id)

  return (
    <article className="card">
      <Link to={`/listings/${listing.id}`} className="card-art">
        <div className="corner tl" />
        <div className="corner tr" />
        <div className="status-tag">{listing.status === 'sale' ? 'For sale' : 'For rent'}</div>
        <HouseSketch type={listing.sketch} />
      </Link>
      <button
        type="button"
        className={`fav-btn ${saved ? 'saved' : ''}`}
        aria-label={saved ? 'Remove from saved' : 'Save listing'}
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          toggleFavorite(listing.id)
        }}
      >
        {saved ? '♥' : '♡'}
      </button>
      <div className="card-body" onClick={() => navigate(`/listings/${listing.id}`)} role="link" tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter') navigate(`/listings/${listing.id}`)
        }}
      >
        <div className="card-coord mono">
          LOT {listing.lot} · {listing.coords}
        </div>
        <div className="card-title">{listing.title}</div>
        <div className="card-addr">{listing.address}</div>
        <div className="card-specs">
          <span>{formatBeds(listing.beds)}</span>
          <span>BA {listing.baths}</span>
          <span>{listing.sqft.toLocaleString('en-CA')} SQFT</span>
        </div>
        <div className="card-price">{formatPrice(listing)}</div>
      </div>
    </article>
  )
}
