import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span className="mono">© 2026 FIELDSTONE &amp; CO. · MONTRÉAL, QC</span>
        <div className="footer-links">
          <Link to="/#listings">Listings</Link>
          <Link to="/#approach">Approach</Link>
          <Link to="/saved">Saved</Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}
