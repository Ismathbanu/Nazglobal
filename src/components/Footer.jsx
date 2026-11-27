import { exportCatalogue } from '../data/exportCatalogue'
import { offices, enquiryEmail } from '../data/company'
import { Link } from 'react-router-dom'
import { MapPin, Mail } from 'lucide-react'
import './Footer.css'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Premium Dates', to: '/dates' },
  { label: 'Services', to: '/services' },
  { label: 'Our Brands', to: '/brands' },
  { label: 'Global Export', to: '/export' },
  { label: 'Contact', to: '/contact' },
]

const productLinks = exportCatalogue.map(({ name, id }) => ({
  label: name,
  to: '/products#' + id,
}))

export default function Footer() {
  return (
    <footer className="footer">
      {/* Main footer */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 44, height: 44, flexShrink: 0 }}>
                  <circle cx="20" cy="20" r="20" fill="var(--primary)" />
                  <path d="M20 8C20 8 12 14 12 22C12 26.4 15.6 30 20 30C24.4 30 28 26.4 28 22C28 14 20 8 20 8Z" fill="var(--gold)" />
                  <path d="M20 12C20 12 15 16.5 15 22C15 24.8 17.2 27 20 27C22.8 27 25 24.8 25 22C25 16.5 20 12 20 12Z" fill="var(--primary-light)" />
                  <circle cx="20" cy="22" r="3" fill="var(--primary)" />
                </svg>
                <div>
                  <span className="footer__logo-main">NAZ Global Ventures</span>
                  <span className="footer__logo-sub">Pvt Ltd</span>
                </div>
              </div>
              <p className="footer__tagline">
                Connecting Markets. Delivering Quality. Building Trust.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Quick Links</h4>
              <ul className="footer__links">
                {quickLinks.map(l => (
                  <li key={l.to}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div className="footer__col">
              <h4 className="footer__col-title">Our Products</h4>
              <ul className="footer__links">
                {productLinks.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__col-title">Contact Us</h4>
              <div className="footer__contact-items">
                {offices.map(office => (
                  <div className="footer__contact-item" key={office.title}>
                    <MapPin size={16} />
                    <div>
                      <strong>{office.title}</strong><br />
                      {office.location}<br />
                      <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a>
                    </div>
                  </div>
                ))}
                <a href={`mailto:${enquiryEmail}`} className="footer__contact-item footer__contact-link">
                  <Mail size={16} />
                  <span>{enquiryEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container flex-between" style={{ flexWrap: 'wrap', gap: 12 }}>
          <p>© {new Date().getFullYear()} NAZ Global Ventures Pvt Ltd. All rights reserved.</p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
            Premium Food Export | India · UAE · Malaysia
          </p>
        </div>
      </div>
    </footer>
  )
}
