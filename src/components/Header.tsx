import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const homeHash = location.pathname === '/' ? '' : '/'

  return (
    <header>
      <nav className="wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <svg className="brand-mark" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <path d="M13 3L23 10.5V23H3V10.5L13 3Z" stroke="#A66B3E" strokeWidth="1.4" />
            <path d="M9 23V15H17V23" stroke="#1B2A3A" strokeWidth="1.4" />
          </svg>
          <div>
            <div className="brand-name">Fieldstone &amp; Co.</div>
            <span className="brand-tag">PROPERTY SURVEYORS · EST. 2014</span>
          </div>
        </Link>
        <div className="navlinks">
          <a href={`${homeHash}#listings`}>Listings</a>
          <a href={`${homeHash}#approach`}>Approach</a>
          <NavLink to="/saved">Saved</NavLink>
          <a href={`${homeHash}#contact`}>Contact</a>
        </div>
        <a href={`${homeHash}#contact`} className="nav-cta">
          BOOK A VIEWING →
        </a>
        <button className="menu-btn" type="button" aria-label="Menu" onClick={() => setOpen((value) => !value)}>
          <span />
        </button>
      </nav>
      <div className={`mobile-nav wrap ${open ? 'open' : ''}`}>
        <a href={`${homeHash}#listings`} onClick={() => setOpen(false)}>
          Listings
        </a>
        <a href={`${homeHash}#approach`} onClick={() => setOpen(false)}>
          Approach
        </a>
        <NavLink to="/saved" onClick={() => setOpen(false)}>
          Saved
        </NavLink>
        <a href={`${homeHash}#contact`} onClick={() => setOpen(false)}>
          Contact
        </a>
      </div>
    </header>
  )
}
