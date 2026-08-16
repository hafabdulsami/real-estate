import { projects } from '../data/projects'
import { ProjectGrid } from '../components/ProjectGrid'
import { useFavorites } from '../context/FavoritesContext'

export function Saved() {
  const { favorites } = useFavorites()
  const savedProjects = projects.filter((project) => favorites.includes(project.id))

  return (
    <section className="section" id="saved">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Your file</div>
            <h2>Saved work</h2>
          </div>
          <p>
            {favorites.length === 0
              ? 'Heart a card on the work page to keep it here.'
              : `${favorites.length} case${favorites.length === 1 ? '' : 's'} on your shortlist.`}
          </p>
        </div>
        {savedProjects.length === 0 ? (
          <div className="empty-state" style={{ border: '1px solid var(--line)' }}>
            <h3>Nothing saved yet</h3>
            <p>Browse work and tap the heart to build a shortlist.</p>
          </div>
        ) : (
          <ProjectGrid projects={savedProjects} savedOnly />
        )}
      </div>
    </section>
  )
}
