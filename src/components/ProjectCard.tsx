import { Link, useNavigate } from 'react-router-dom'
import type { Project } from '../types'
import { useFavorites } from '../context/FavoritesContext'
import { formatCategory, formatMeta } from '../lib/format'
import { HouseSketch } from './HouseSketch'

type Props = {
  project: Project
}

export function ProjectCard({ project }: Props) {
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(project.id)

  return (
    <article className="card">
      <Link to={`/work/${project.id}`} className="card-art">
        <div className="corner tl" />
        <div className="corner tr" />
        <div className="status-tag">{formatCategory(project)}</div>
        <HouseSketch type={project.sketch} />
      </Link>
      <button
        type="button"
        className={`fav-btn ${saved ? 'saved' : ''}`}
        aria-label={saved ? 'Remove from saved' : 'Save project'}
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          toggleFavorite(project.id)
        }}
      >
        {saved ? '♥' : '♡'}
      </button>
      <div
        className="card-body"
        onClick={() => navigate(`/work/${project.id}`)}
        role="link"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter') navigate(`/work/${project.id}`)
        }}
      >
        <div className="card-coord mono">{formatMeta(project)}</div>
        <div className="card-title">{project.title}</div>
        <div className="card-addr">
          {project.client} · {project.role}
        </div>
        <div className="card-specs">
          <span>{project.year}</span>
          <span>{project.duration}</span>
          <span>{project.stack[0]}</span>
        </div>
        <div className="card-price">{project.year}</div>
      </div>
    </article>
  )
}
