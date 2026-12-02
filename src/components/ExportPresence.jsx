import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, MapPin } from 'lucide-react'
import './ExportPresence.css'

const coverage = {
  name: 'Global coverage',
  title: '25+ countries served',
  description: 'Our export network reaches Asia, the Middle East, Africa and Europe.',
}

const origin = {
  name: 'India', title: 'Head Office & Sourcing Hub', description: 'Chennai, Tamil Nadu',
  x: 67.6, y: 48.6,
}

const destinations = [
  { name: 'UAE', title: 'Regional Distribution Hub', description: 'Dubai, United Arab Emirates', x: 59.5, y: 40.8, lift: 14 },
  { name: 'Malaysia', title: 'Southeast Asia Operations', description: 'Petaling Jaya, Selangor', x: 76.5, y: 57, lift: 13 },
  { name: 'United Kingdom', title: 'United Kingdom', description: 'An export market for millets, traditional grains and processed foods.', x: 42.6, y: 24.3, lift: 24 },
  { name: 'United States', title: 'United States', description: 'An export market for spices, coconut products and traditional grains.', x: 16.8, y: 35.7, lift: 34 },
  { name: 'Japan', title: 'Japan', description: 'An export market for nuts and dry fruits.', x: 85.3, y: 34, lift: 23 },
]

function routePath(destination) {
  const midX = (origin.x + destination.x) / 2
  const arcY = Math.min(origin.y, destination.y) - destination.lift
  return 'M ' + origin.x + ' ' + origin.y + ' Q ' + midX + ' ' + arcY + ' ' + destination.x + ' ' + destination.y
}

export default function ExportPresence() {
  const [selected, setSelected] = useState(coverage)
  const [preview, setPreview] = useState(null)
  const active = preview ?? selected

  function locationProps(location) {
    return {
      onPointerEnter: event => {
        if (event.pointerType === 'mouse') setPreview(location)
      },
      onFocus: event => {
        if (event.currentTarget.matches(':focus-visible')) setPreview(location)
      },
      onBlur: () => setPreview(null),
      onClick: () => {
        setPreview(null)
        setSelected(location)
      },
      'aria-pressed': selected === location,
    }
  }

  return (
    <section className="export-presence" aria-labelledby="home-reach-title">
      <div className="container">
        <header className="export-presence__heading">
          <span className="home-section-label">Our Reach</span>
          <h2 className="home-section-heading" id="home-reach-title">Global Export <span>Presence</span></h2>
        </header>
        <div className="export-presence__layout" onPointerLeave={() => setPreview(null)}>
          <div className="export-presence__map" aria-label="Illustrative export routes from India" role="group">
            <svg className="export-presence__routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {destinations.map(destination => {
                const path = routePath(destination)
                const highlighted = active === coverage || active === origin || active === destination

                return (
                  <g key={destination.name} data-highlighted={highlighted}>
                    <path className="export-presence__route" d={path} vectorEffect="non-scaling-stroke" />
                  </g>
                )
              })}
            </svg>
            {[origin, ...destinations].map(hub => (
              <button key={hub.name} type="button" className="export-presence__pin"
                style={{ left: hub.x + '%', top: hub.y + '%' }}
                data-active={active === hub} data-origin={hub === origin} aria-label={hub.name + ' export location'} {...locationProps(hub)}>
                <MapPin size={21} aria-hidden="true" />
                <span className="export-presence__pin-label" aria-hidden="true">{hub.name}</span>
              </button>
            ))}
          </div>

          <div className="export-presence__panel">
            <div className="export-presence__metric">
              <Globe size={23} aria-hidden="true" />
              <span><strong>25+</strong> countries served</span>
            </div>
            <div className="export-presence__locations" aria-label="Select export coverage" role="group">
              {[coverage, origin, ...destinations].map(location => (
                <button key={location.name} type="button" data-active={active === location} {...locationProps(location)}>
                  {location === coverage ? 'Global' : location.name}
                </button>
              ))}
            </div>
            <div className="export-presence__detail" aria-live="polite" aria-atomic="true">
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
            <Link to="/export" className="export-presence__link">
              View Export Operations <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
