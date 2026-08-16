import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span className="mono">© 2026 ABDUL SAMI · PORTFOLIO</span>
        <div className="footer-links">
          <Link to="/#work">Work</Link>
          <Link to="/#approach">Approach</Link>
          <Link to="/saved">Saved</Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}
