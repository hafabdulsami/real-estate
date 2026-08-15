import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { listings } from '../data/listings'
import { HouseSketch } from '../components/HouseSketch'
import { ListingCard } from '../components/ListingCard'
import { useFavorites } from '../context/FavoritesContext'
import { formatBeds, formatPrice } from '../lib/format'

export function ListingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const listing = listings.find((item) => item.id === id)

  if (!listing) {
    return <Navigate to="/" replace />
  }

  const related = listings
    .filter((item) => item.id !== listing.id && item.status === listing.status)
    .slice(0, 3)

  const saved = isFavorite(listing.id)

  return (
    <>
      <section className="detail-hero wrap">
        <Link to="/#listings" className="back-link">
          ← Back to listings
        </Link>
        <div className="detail-grid">
          <div>
            <div className="detail-art">
              <div className="corner tl" />
              <div className="corner tr" />
              <div className="status-tag">{listing.status === 'sale' ? 'For sale' : 'For rent'}</div>
              <HouseSketch type={listing.sketch} />
            </div>
            <div className="detail-meta">
              <span className="pill">LOT {listing.lot}</span>
              <span className="pill">{listing.coords}</span>
              <span className="pill">Surveyed {listing.surveyed}</span>
              <span className="pill">Built {listing.yearBuilt}</span>
            </div>
          </div>
          <div>
            <div className="eyebrow">{listing.neighborhood}</div>
            <h1 className="detail-title">{listing.title}</h1>
            <p className="detail-addr">{listing.address}</p>
            <div className="detail-price">{formatPrice(listing)}</div>
            <div className="detail-specs">
              <div>
                <div className="n">{formatBeds(listing.beds)}</div>
                <div className="l">Beds</div>
              </div>
              <div>
                <div className="n">{listing.baths}</div>
                <div className="l">Baths</div>
              </div>
              <div>
                <div className="n">{listing.sqft.toLocaleString('en-CA')}</div>
                <div className="l">Sqft</div>
              </div>
              <div>
                <div className="n">{listing.yearBuilt}</div>
                <div className="l">Year</div>
              </div>
            </div>
            <p className="detail-copy">{listing.longDescription}</p>
            <ul className="feature-list">
              {listing.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="detail-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  navigate('/', {
                    state: {
                      listingId: listing.id,
                      interest: listing.status === 'rent' ? 'Renting' : 'Buying',
                    },
                  })
                }
              >
                Request viewing →
              </button>
              <button
                type="button"
                className={`btn-ghost ${saved ? 'saved' : ''}`}
                onClick={() => toggleFavorite(listing.id)}
              >
                {saved ? 'Saved ♥' : 'Save listing ♡'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section related">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Same file drawer</div>
                <h2>Related {listing.status === 'sale' ? 'sales' : 'rentals'}</h2>
              </div>
              <p>Other surveyed properties with the same listing status.</p>
            </div>
            <div className="listing-grid">
              {related.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
