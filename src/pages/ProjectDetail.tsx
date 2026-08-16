import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { categoryLabel, projects } from '../data/projects'
import { HouseSketch } from '../components/HouseSketch'
import { ProjectCard } from '../components/ProjectCard'
import { useFavorites } from '../context/FavoritesContext'
import { formatMeta } from '../lib/format'

export function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const project = projects.find((item) => item.id === id)

  if (!project) {
    return <Navigate to="/" replace />
  }

  const related = projects
    .filter((item) => item.id !== project.id && item.category === project.category)
    .slice(0, 3)

  const saved = isFavorite(project.id)

  return (
    <>
      <section className="detail-hero wrap">
        <Link to="/#work" className="back-link">
          ← Back to work
        </Link>
        <div className="detail-grid">
          <div>
            <div className="detail-art">
              <div className="corner tl" />
              <div className="corner tr" />
              <div className="status-tag">{categoryLabel[project.category]}</div>
              <HouseSketch type={project.sketch} />
            </div>
            <div className="detail-meta">
              <span className="pill">CASE {project.code}</span>
              <span className="pill">{project.location}</span>
              <span className="pill">{project.year}</span>
              <span className="pill">{project.duration}</span>
            </div>
          </div>
          <div>
            <div className="eyebrow">{project.client}</div>
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-addr">
              {project.role} · {formatMeta(project)}
            </p>
            <div className="detail-price">{project.year}</div>
            <div className="detail-specs">
              <div>
                <div className="n">{categoryLabel[project.category]}</div>
                <div className="l">Discipline</div>
              </div>
              <div>
                <div className="n">{project.duration}</div>
                <div className="l">Duration</div>
              </div>
              <div>
                <div className="n">{project.stack.length}</div>
                <div className="l">Tools</div>
              </div>
              <div>
                <div className="n">{project.year}</div>
                <div className="l">Year</div>
              </div>
            </div>
            <p className="detail-copy">{project.longDescription}</p>
            <ul className="feature-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="detail-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  navigate('/', {
                    state: {
                      projectId: project.id,
                      interest: 'Freelance',
                    },
                  })
                }
              >
                Discuss this work →
              </button>
              <button
                type="button"
                className={`btn-ghost ${saved ? 'saved' : ''}`}
                onClick={() => toggleFavorite(project.id)}
              >
                {saved ? 'Saved ♥' : 'Save case ♡'}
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
                <div className="eyebrow">Same drawer</div>
                <h2>Related {categoryLabel[project.category].toLowerCase()} work</h2>
              </div>
              <p>Other cases in the same discipline.</p>
            </div>
            <div className="listing-grid">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
