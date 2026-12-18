import { isPageVisible } from '../data/pageVisibility'
import headerLogo from '../assets/naz-header-logo.webp'
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Premium Dates', to: '/dates' },
  { label: 'Our Brands', to: '/brands' },
  { label: 'Global Export', to: '/export' },
  { label: 'Contact Us', to: '/contact-us' },
].filter(link => isPageVisible(link.to))

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuLocation, setMenuLocation] = useState(null)
  const location = useLocation()
  const menuOpen = menuLocation === location

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (to) => location.pathname === to

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <img src={headerLogo} alt="NAZ Global Ventures Private Limited" width="740" height="124" />
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link${isActive(link.to) ? ' navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <Link to="/contact-us#contact-form" className="navbar__cta-btn">Request a Quote</Link>
          <button
            className="navbar__hamburger"
            onClick={() => setMenuLocation(menuOpen ? null : location)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div id="mobile-navigation" className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        <nav>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__mobile-link${isActive(link.to) ? ' active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
