import { useMemo, useState } from 'react'
import type { Project, ProjectCategory } from '../types'
import { ProjectCard } from './ProjectCard'
import { useFavorites } from '../context/FavoritesContext'
import { categoryLabel } from '../data/projects'

type CategoryFilter = 'all' | ProjectCategory
type SortKey = 'year-desc' | 'year-asc' | 'name'

type Props = {
  projects: Project[]
  savedOnly?: boolean
}

export function ProjectGrid({ projects, savedOnly = false }: Props) {
  const { favorites } = useFavorites()
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('year-desc')
  const [showSaved, setShowSaved] = useState(savedOnly)

  const counts = {
    web: projects.filter((project) => project.category === 'web').length,
    product: projects.filter((project) => project.category === 'product').length,
    brand: projects.filter((project) => project.category === 'brand').length,
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()

    const next = projects.filter((project) => {
      if (showSaved && !favorites.includes(project.id)) return false
      if (category !== 'all' && project.category !== category) return false
      if (!needle) return true
      return [project.title, project.client, project.role, project.location, ...project.stack]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    })

    next.sort((a, b) => {
      if (sort === 'year-asc') return a.year - b.year
      if (sort === 'name') return a.title.localeCompare(b.title)
      return b.year - a.year
    })

    return next
  }, [category, favorites, projects, query, showSaved, sort])

  return (
    <>
      <div className="toolbar">
        <div className="filters">
          <button
            className={`filter-btn ${category === 'all' ? 'active' : ''}`}
            type="button"
            onClick={() => setCategory('all')}
          >
            ALL ({projects.length})
          </button>
          {(['web', 'product', 'brand'] as const).map((key) => (
            <button
              key={key}
              className={`filter-btn ${category === key ? 'active' : ''}`}
              type="button"
              onClick={() => setCategory(key)}
            >
              {categoryLabel[key].toUpperCase()} ({counts[key]})
            </button>
          ))}
        </div>
        <div className="search-row">
          <input
            type="search"
            placeholder="Search by project, client, or stack"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
            <option value="year-desc">Newest first</option>
            <option value="year-asc">Oldest first</option>
            <option value="name">Name A–Z</option>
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

      <div className="listing-grid" id="workGrid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No projects match</h3>
            <p>Try another filter, or clear saved-only view.</p>
          </div>
        ) : (
          filtered.map((project) => <ProjectCard key={project.id} project={project} />)
        )}
      </div>
    </>
  )
}
