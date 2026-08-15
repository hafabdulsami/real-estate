import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { ListingDetail } from './pages/ListingDetail'
import { Saved } from './pages/Saved'

function HashScroller() {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/' && location.state && typeof location.state === 'object' && 'listingId' in location.state) {
      const contact = document.getElementById('contact')
      contact?.scrollIntoView({ behavior: 'smooth' })
      return
    }

    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash, location.state])

  return null
}

export default function App() {
  return (
    <>
      <Header />
      <HashScroller />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
      <Footer />
    </>
  )
}
