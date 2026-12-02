import { offices, enquiryEmail } from '../data/company'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import './Footer.css'

const linkGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Products', to: '/products' },
      { label: 'Premium Dates', to: '/dates' },
      { label: 'Our Brands', to: '/brands' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Global Export', to: '/export' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      {/* Main footer */}
      <div className="container footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="20" cy="20" r="20" fill="var(--primary)" />
              <path d="M20 8C20 8 12 14 12 22C12 26.4 15.6 30 20 30C24.4 30 28 26.4 28 22C28 14 20 8 20 8Z" fill="var(--gold)" />
              <path d="M20 12C20 12 15 16.5 15 22C15 24.8 17.2 27 20 27C22.8 27 25 24.8 25 22C25 16.5 20 12 20 12Z" fill="var(--primary-light)" />
              <circle cx="20" cy="22" r="3" fill="var(--primary)" />
            </svg>
            <div>
              <span className="footer__logo-main">NAZ Global Ventures</span>
              <span className="footer__logo-sub">Pvt Ltd</span>
            </div>
          </Link>
          <p className="footer__tagline">
            Connecting Markets. Delivering Quality. Building Trust.
          </p>
          <a className="footer__link" href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a>
        </div>

        {linkGroups.map(({ title, links }) => (
          <nav aria-label={title} key={title}>
            <h2 className="footer__col-title">{title}</h2>
            <ul className="footer__links">
              {links.map(({ label, to }) => (
                <li key={to}><Link to={to} className="footer__link">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div className="footer__col">
          <h2 className="footer__col-title">Our Offices</h2>
          <div className="footer__contact-items">
            {offices.map(office => (
              <div className="footer__contact-item" key={office.title}>
                <MapPin size={14} aria-hidden="true" />
                <div>
                  <strong>{office.title}</strong>
                  <span>{office.location}</span>
                  <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container">
          <a className="footer__credit" href="https://dgbirdmedia.com/">
            Copyright © 2026 Naz Global Ventures | Powered by DGbird Media
          </a>
        </div>
      </div>
    </footer>
  )
}
