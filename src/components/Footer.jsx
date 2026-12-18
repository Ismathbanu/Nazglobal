import { isPageVisible } from '../data/pageVisibility'
import footerLogo from '../assets/naz-footer-logo.webp'
import { offices, enquiryEmail } from '../data/company'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import './Footer.css'

const quickLinks = [
  { label: 'Products', to: '/products' },
  { label: 'Premium Dates', to: '/dates' },
  { label: 'Our Brands', to: '/brands' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Global Export', to: '/export' },
  { label: 'Contact Us', to: '/contact-us' },
].filter(link => isPageVisible(link.to))

export default function Footer() {
  return (
    <footer className="footer">
      {/* Main footer */}
      <div className="container footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img src={footerLogo} alt="NAZ Global Ventures Private Limited" width="424" height="260" loading="lazy" />
          </Link>
          <p className="footer__tagline">
            Connecting Markets. Delivering Quality. Building Trust.
          </p>
          <a className="footer__link" href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="footer__col-title">Quick Links</h2>
          <ul className="footer__links">
            {quickLinks.map(({ label, to }) => (
              <li key={to}><Link to={to} className="footer__link">{label}</Link></li>
            ))}
          </ul>
        </nav>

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
