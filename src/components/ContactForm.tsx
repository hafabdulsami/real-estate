import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { projects } from '../data/projects'

type FormState = {
  phone: string
  interest: string
  projectId: string
  message: string
}

const emptyForm: FormState = {
  phone: '',
  interest: 'Freelance',
  projectId: '',
  message: '',
}

export function ContactForm() {
  const location = useLocation()
  const preset = (location.state as { projectId?: string; interest?: string } | null) ?? {}
  const [form, setForm] = useState<FormState>({
    ...emptyForm,
    projectId: preset.projectId ?? '',
    interest: preset.interest ?? 'Freelance',
    message: preset.projectId
      ? `I'd like to talk about ${projects.find((item) => item.id === preset.projectId)?.title ?? 'this project'}...`
      : '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!preset.projectId) return
    const project = projects.find((item) => item.id === preset.projectId)
    setForm((current) => ({
      ...current,
      projectId: preset.projectId ?? '',
      interest: preset.interest ?? current.interest,
      message: project ? `I'd like to talk about ${project.title}...` : current.message,
    }))
  }, [preset.projectId, preset.interest])

  const projectOptions = useMemo(
    () => projects.map((project) => ({ id: project.id, title: project.title })),
    [],
  )

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
    setSuccess('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.message.trim()) {
      setError('A message is required.')
      return
    }

    const inquiries = JSON.parse(localStorage.getItem('sami-inquiries') ?? '[]') as FormState[]
    inquiries.push(form)
    localStorage.setItem('sami-inquiries', JSON.stringify(inquiries))

    const project = projects.find((item) => item.id === form.projectId)
    setSuccess(
      project
        ? `Message saved. I'll follow up about ${project.title}.`
        : "Message saved. I'll follow up shortly.",
    )
    setForm(emptyForm)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row2">
        <div>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 (514) 555-0100"
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="interest">Interested in</label>
          <select
            id="interest"
            value={form.interest}
            onChange={(event) => update('interest', event.target.value)}
          >
            <option>Freelance</option>
            <option>Full-time</option>
            <option>Collaboration</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="project">About a project</label>
        <select
          id="project"
          value={form.projectId}
          onChange={(event) => update('projectId', event.target.value)}
        >
          <option value="">General inquiry</option>
          {projectOptions.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="I'd like to talk about a new archive site..."
          value={form.message}
          onChange={(event) => update('message', event.target.value)}
          required
        />
      </div>
      <div className="submit-row">
        <button type="submit" className="btn-primary">
          Send message →
        </button>
        {error ? <span className="form-error">{error}</span> : null}
        {success ? <span className="form-note success">{success}</span> : null}
      </div>
    </form>
  )
}
