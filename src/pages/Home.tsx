import { Link } from 'react-router-dom'
import { featuredProject, profileStats, projects } from '../data/projects'
import { ContactForm } from '../components/ContactForm'
import { ProjectGrid } from '../components/ProjectGrid'
import { HouseSketch } from '../components/HouseSketch'
import { formatMeta } from '../lib/format'

const steps = [
  {
    idx: '01',
    title: 'Walk the brief',
    body: 'Every project starts with a site visit — stakeholders, constraints, and the actual room the work will live in.',
  },
  {
    idx: '02',
    title: 'Log the system',
    body: 'Type, colour, components, and content models get written down before pixels, so nothing is a surprise at handoff.',
  },
  {
    idx: '03',
    title: 'Build against the survey',
    body: 'I design and ship in the same pass: React, accessibility, and a frontend that matches the drawings.',
  },
  {
    idx: '04',
    title: 'Stay after launch',
    body: 'You get the file, the notes, and a contractor list — whether we keep working together or not.',
  },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner wrap">
          <div className="plot-coords">
            <span>45.5019° N, 73.5674° W</span>
            <span>{profileStats.selected} SELECTED WORKS</span>
            <span>DESIGN · ENGINEERING · MONTRÉAL</span>
          </div>
          <h1>
            Selected work,
            <br />
            <em>surveyed</em> before it ships.
          </h1>
          <p>
            I walk every brief, sketch every screen, and log every constraint before a project gets a case
            number. Abdul Sami — designer and developer with {profileStats.selected} pieces on file, each
            documented like it matters.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn-primary">
              View work →
            </a>
            <a href="#contact" className="btn-ghost">
              Start a project
            </a>
          </div>
        </div>
        <div className="hero-stats">
          <div>
            <div className="num">{profileStats.selected}</div>
            <div className="label">Selected works</div>
          </div>
          <div>
            <div className="num">{profileStats.clients}</div>
            <div className="label">Clients on file</div>
          </div>
          <div>
            <div className="num">{profileStats.cities}</div>
            <div className="label">Cities shipped</div>
          </div>
          <div>
            <div className="num">{profileStats.years}yr</div>
            <div className="label">In the field</div>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Case file</div>
              <h2>Work on file</h2>
            </div>
            <p>Filter by discipline. Every card is drawn from a real brief — dummy names, real process.</p>
          </div>
          <ProjectGrid projects={projects} />
        </div>
      </section>

      <section className="section featured">
        <div className="wrap">
          <div className="section-head" style={{ borderColor: 'rgba(245,241,230,0.18)' }}>
            <div>
              <div className="eyebrow">Featured case</div>
              <h2>{featuredProject.title}</h2>
            </div>
            <p style={{ color: 'rgba(245,241,230,0.6)' }}>
              The most-read case this year — full survey notes available on request.
            </p>
          </div>
          <div className="featured-grid">
            <div className="featured-art">
              <HouseSketch type={featuredProject.sketch} dark />
            </div>
            <div className="featured-desc">
              <div className="featured-coord mono">{formatMeta(featuredProject)}</div>
              <h3>{featuredProject.client}</h3>
              <p>{featuredProject.longDescription}</p>
              <div className="featured-specs">
                <div>
                  <div className="n">{featuredProject.year}</div>
                  <div className="l">Year</div>
                </div>
                <div>
                  <div className="n">{featuredProject.duration}</div>
                  <div className="l">Duration</div>
                </div>
                <div>
                  <div className="n">{featuredProject.role.split(' ')[0]}</div>
                  <div className="l">Role</div>
                </div>
              </div>
              <div className="featured-actions">
                <Link to={`/work/${featuredProject.id}`} className="btn-primary">
                  Open case study →
                </Link>
                <Link
                  to="/#contact"
                  state={{ projectId: featuredProject.id, interest: 'Freelance' }}
                  className="btn-ghost"
                >
                  Discuss this work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="approach">
        <div className="wrap approach-grid">
          <div>
            <div className="eyebrow">How I work</div>
            <h2>I treat every brief like a site survey, not a mood board.</h2>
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
            <h2>Start a project</h2>
            <p>
              Tell me what you&apos;re building and I&apos;ll match it against how I work — including
              collaborations that aren&apos;t on the public file.
            </p>
            <div className="agent">
              <div className="agent-role mono">DESIGNER &amp; DEVELOPER</div>
              <div className="agent-detail">github.com/hafabdulsami</div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
