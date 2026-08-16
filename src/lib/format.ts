import type { Project } from '../types'
import { categoryLabel } from '../data/projects'

export function formatCategory(project: Project) {
  return categoryLabel[project.category]
}

export function formatMeta(project: Project) {
  return `CASE ${project.code} · ${project.location.toUpperCase()} · ${project.year}`
}
