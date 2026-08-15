import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { listings } from '../data/listings'

type FormState = {
  name: string
  email: string
  phone: string
  interest: string
  listingId: string
  message: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  interest: 'Buying',
  listingId: '',
  message: '',
}

export function ContactForm() {
  const location = useLocation()
  const preset = (location.state as { listingId?: string; interest?: string } | null) ?? {}
  const [form, setForm] = useState<FormState>({
    ...emptyForm,
    listingId: preset.listingId ?? '',
    interest: preset.interest ?? 'Buying',
    message: preset.listingId
      ? `I'd like to view ${listings.find((item) => item.id === preset.listingId)?.title ?? 'this listing'}...`
      : '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!preset.listingId) return
    const listing = listings.find((item) => item.id === preset.listingId)
    setForm((current) => ({
      ...current,
      listingId: preset.listingId ?? '',
      interest: preset.interest ?? current.interest,
      message: listing ? `I'd like to view ${listing.title}...` : current.message,
    }))
  }, [preset.listingId, preset.interest])

  const listingOptions = useMemo(
    () => listings.map((listing) => ({ id: listing.id, title: listing.title })),
    [],
  )

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
    setSuccess('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email.')
      return
    }

    const inquiries = JSON.parse(localStorage.getItem('fieldstone-inquiries') ?? '[]') as FormState[]
    inquiries.push(form)
    localStorage.setItem('fieldstone-inquiries', JSON.stringify(inquiries))

    const listing = listings.find((item) => item.id === form.listingId)
    setSuccess(
      listing
        ? `Inquiry saved. Claire will follow up about ${listing.title}.`
        : 'Inquiry saved. Claire will follow up shortly.',
    )
    setForm(emptyForm)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row2">
        <div>
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Alex Tremblay"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="alex@email.com"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            required
          />
        </div>
      </div>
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
            <option>Buying</option>
            <option>Renting</option>
            <option>Selling</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="listing">Listing</label>
        <select
          id="listing"
          value={form.listingId}
          onChange={(event) => update('listingId', event.target.value)}
        >
          <option value="">No specific listing</option>
          {listingOptions.map((listing) => (
            <option key={listing.id} value={listing.id}>
              {listing.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="I'd like to view 1902 Avenue Bernard..."
          value={form.message}
          onChange={(event) => update('message', event.target.value)}
        />
      </div>
      <div className="submit-row">
        <button type="submit" className="btn-primary">
          Send inquiry →
        </button>
        {error ? <span className="form-error">{error}</span> : null}
        {success ? <span className="form-note success">{success}</span> : null}
      </div>
    </form>
  )
}
