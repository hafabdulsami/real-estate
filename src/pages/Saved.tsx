import { listings } from '../data/listings'
import { ListingGrid } from '../components/ListingGrid'
import { useFavorites } from '../context/FavoritesContext'

export function Saved() {
  const { favorites } = useFavorites()
  const savedListings = listings.filter((listing) => favorites.includes(listing.id))

  return (
    <section className="section" id="saved">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Your file</div>
            <h2>Saved listings</h2>
          </div>
          <p>
            {favorites.length === 0
              ? 'Heart a card on the listings page to keep it here.'
              : `${favorites.length} propert${favorites.length === 1 ? 'y' : 'ies'} on your shortlist.`}
          </p>
        </div>
        {savedListings.length === 0 ? (
          <div className="empty-state" style={{ border: '1px solid var(--line)' }}>
            <h3>Nothing saved yet</h3>
            <p>Browse listings and tap the heart to build a shortlist.</p>
          </div>
        ) : (
          <ListingGrid listings={savedListings} savedOnly />
        )}
      </div>
    </section>
  )
}
