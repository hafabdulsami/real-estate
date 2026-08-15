import { Link } from 'react-router-dom'
import { agencyStats, featuredListing, listings } from '../data/listings'
import { ContactForm } from '../components/ContactForm'
import { ListingGrid } from '../components/ListingGrid'
import { HouseSketch } from '../components/HouseSketch'

const steps = [
  {
    idx: '01',
    title: 'Walk the lot',
    body: 'Every property is measured and photographed in person before it\'s listed — no MLS scraping, no reused photos.',
  },
  {
    idx: '02',
    title: 'Log the condition',
    body: 'Roof age, panel amperage, foundation type — logged upfront so buyers aren\'t surprised at inspection.',
  },
  {
    idx: '03',
    title: 'Price against comps',
    body: 'We pull closed comparables within 400m and 12 months, not neighbourhood averages.',
  },
  {
    idx: '04',
    title: 'Stay after closing',
    body: 'Every client gets our contractor and inspector list, free, whether they bought through us or not.',
  },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner wrap">
          <div className="plot-coords">
            <span>45.5019° N, 73.5674° W</span>
            <span>{agencyStats.active} ACTIVE LISTINGS</span>
            <span>SURVEYED QUEBEC · MONTRÉAL</span>
          </div>
          <h1>
            Every property,
            <br />
            <em>surveyed</em> before it&apos;s sold.
          </h1>
          <p>
            We walk every lot line, sketch every elevation, and log every fixture before a home ever
            gets a listing number. Fieldstone represents {agencyStats.active} properties across greater
            Montréal — each one documented like it matters.
          </p>
          <div className="hero-actions">
            <a href="#listings" className="btn-primary">
              View listings →
            </a>
            <a href="#contact" className="btn-ghost">
              Talk to an agent
            </a>
          </div>
        </div>
        <div className="hero-stats">
          <div>
            <div className="num">{agencyStats.active}</div>
            <div className="label">Active listings</div>
          </div>
          <div>
            <div className="num">{agencyStats.closed}</div>
            <div className="label">Properties closed</div>
          </div>
          <div>
            <div className="num">{agencyStats.avgDaysToOffer}</div>
            <div className="label">Avg. days to offer</div>
          </div>
          <div>
            <div className="num">{agencyStats.yearsInField}yr</div>
            <div className="label">In the field</div>
          </div>
        </div>
      </section>

      <section className="section" id="listings">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Current inventory</div>
              <h2>Listings on file</h2>
            </div>
            <p>Filter, search, and save. Every card is drawn from our own site surveys, not stock photography.</p>
          </div>
          <ListingGrid listings={listings} />
        </div>
      </section>

      <section className="section featured">
        <div className="wrap">
          <div className="section-head" style={{ borderColor: 'rgba(245,241,230,0.18)' }}>
            <div>
              <div className="eyebrow">Property of the month</div>
              <h2>{featuredListing.title}</h2>
            </div>
            <p style={{ color: 'rgba(245,241,230,0.6)' }}>
              Our most-viewed listing this quarter — full survey report available on request.
            </p>
          </div>
          <div className="featured-grid">
            <div className="featured-art">
              <HouseSketch type={featuredListing.sketch} dark />
            </div>
            <div className="featured-desc">
              <div className="featured-coord mono">
                LOT {featuredListing.lot} · {featuredListing.coords} · SURVEYED {featuredListing.surveyed.toUpperCase()}
              </div>
              <h3>{featuredListing.address.split(',')[0]}</h3>
              <p>{featuredListing.longDescription}</p>
              <div className="featured-specs">
                <div>
                  <div className="n">{featuredListing.beds}</div>
                  <div className="l">Bedrooms</div>
                </div>
                <div>
                  <div className="n">{featuredListing.baths}</div>
                  <div className="l">Bathrooms</div>
                </div>
                <div>
                  <div className="n">{featuredListing.sqft.toLocaleString('en-CA')}</div>
                  <div className="l">Sqft</div>
                </div>
              </div>
              <div className="featured-actions">
                <Link to={`/listings/${featuredListing.id}`} className="btn-primary">
                  Open full survey →
                </Link>
                <Link
                  to="/#contact"
                  state={{ listingId: featuredListing.id, interest: 'Buying' }}
                  className="btn-ghost"
                >
                  Request viewing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="approach">
        <div className="wrap approach-grid">
          <div>
            <div className="eyebrow">How we work</div>
            <h2>We treat every listing like a site survey, not a sales sheet.</h2>
          </div>
          <div className="approach-list">
            {steps.map((step) => (
              <div className="approach-item" key={step.idx}>
                <div className="idx mono">{step.idx}</div>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <div className="eyebrow">Get in touch</div>
            <h2>Book a viewing</h2>
            <p>
              Tell us what you&apos;re looking for and we&apos;ll match it against what&apos;s on file —
              including listings not yet public.
            </p>
            <div className="agent">
              <div className="agent-name">Claire Boudreau</div>
              <div className="agent-role mono">PRINCIPAL AGENT</div>
              <div className="agent-detail">
                claire@fieldstoneco.example
                <br />
                +1 (514) 555-0139
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
