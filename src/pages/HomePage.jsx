import { brandPortfolio } from '../data/brandPortfolio'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Globe, Package, Star, ChevronLeft, ChevronRight, ShieldCheck, Leaf, Truck, Boxes, Users, MapPin, Building2, Warehouse, Network, ClipboardCheck, Factory, MessageCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import heroBg from '../assets/home-export-hero.webp'
import datesPremium from '../assets/dates_premium.png'
import spices from '../assets/spices_collection.png'
import privateLabel from '../assets/home-private-label.webp'
import aboutTeam from '../assets/home-export-facility.webp'
import riceImg from '../assets/rice_collection.png'
import pulsesImg from '../assets/pulses_seeds.png'
import oilsImg from '../assets/oils_natural.png'
import fruitsImg from '../assets/fruits_vegetables.png'
import ctaArtwork from '../assets/home-partner-banner.webp'
import './HomePage.css'

const stats = [
  { icon: Package, value: '10', label: 'Product Categories' },
  { icon: Globe, value: '25+', label: 'Countries Served' },
  { icon: Factory, value: '50+', label: 'Private-Label Brands Supported' },
  { icon: ShieldCheck, value: '2015', label: 'Founded' },
  { icon: Leaf, value: '4', label: 'Continents Served' },
]

const aboutFeatures = [
  { icon: Leaf, label: 'Sourcing from Verified Farms' },
  { icon: ClipboardCheck, label: 'Stringent Quality Control' },
  { icon: Truck, label: 'Global Export Logistics' },
  { icon: Factory, label: 'Private Labelling Solutions' },
]

const exportMarkets = [
  { name: 'India', flag: '🇮🇳' },
  { name: 'UAE', flag: '🇦🇪' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Global', detail: 'Expanding worldwide' },
]

const productCategories = [
  { name: 'Premium Dates', image: datesPremium, to: '/dates' },
  { name: 'Rice', image: riceImg, to: '/products#rice' },
  { name: 'Pulses & Seeds', image: pulsesImg, to: '/products#pulses' },
  { name: 'Spices &\nCurry Powders', image: spices, to: '/products#spices' },
  { name: 'Oils &\nNatural Products', image: oilsImg, to: '/products#oils' },
  { name: 'Fruits &\nVegetables', image: fruitsImg, to: '/products#fruits' },
]

const testimonials = [
  { name: 'Ahmed Al Rashidi', role: 'Import Manager, Dubai', text: 'NAZ Global has been our trusted dates supplier for 5+ years. Exceptional quality, on-time delivery, and professional packaging every time.', rating: 5 },
  { name: 'Raj Kumar Nair', role: 'Procurement Head, Malaysia', text: 'Their private labelling service is outstanding. The team handled everything from branding to customs documentation perfectly.', rating: 5 },
  { name: 'Sarah Abdullah', role: 'F&B Director, Kuala Lumpur', text: 'Premium quality spices and rice at competitive export prices. NAZ Global is our go-to Indian supplier for all food categories.', rating: 5 },
]

const reachLocations = [
  { icon: Building2, name: 'India', role: 'Head Office & Sourcing Hub', location: 'Chennai, Tamil Nadu' },
  { icon: Warehouse, name: 'UAE', role: 'Regional Distribution Hub', location: 'Dubai' },
  { icon: Network, name: 'Malaysia', role: 'Southeast Asia Operations', location: 'Petaling Jaya, Selangor' },
  { icon: Globe, name: 'Global', role: 'Export to 25+ Countries', location: 'Worldwide Delivery' },
]

const advantages = [
  { icon: Leaf, label: 'Premium Quality', detail: 'Verified farm sourcing and quality checks before export.' },
  { icon: Boxes, label: 'Diverse Product Range', detail: 'Dates, rice, spices, pulses and more from a single supplier.' },
  { icon: Globe, label: 'Global Network', detail: 'Regional distribution and delivery to 25+ countries.' },
  { icon: ShieldCheck, label: 'Compliance & Certification', detail: 'Export documentation and packaging tailored to market requirements.' },
  { icon: Users, label: 'Reliable Partnerships', detail: 'One team to coordinate sourcing, private labelling and shipment.' },
]

export default function HomePage() {
  const brandSlider = useRef(null)
  const brandTrack = useRef(null)

  function changeBrand(direction) {
    const track = brandTrack.current
    const [first, second] = track.children
    const step = second.offsetLeft - first.offsetLeft
    const end = track.scrollWidth - track.clientWidth

    if (direction > 0 && track.scrollLeft >= end - 1) {
      track.scrollTo({ left: 0 })
    } else if (direction < 0 && track.scrollLeft <= 1) {
      track.scrollTo({ left: end })
    } else {
      track.scrollBy({ left: direction * step })
    }
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const slider = brandSlider.current
    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(slider)

    const timer = window.setInterval(() => {
      if (visible && !document.hidden && !slider.matches(':hover, :focus-within')) {
        changeBrand(1)
      }
    }, 3500)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  const [testIdx, setTestIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTestIdx(i => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <PageTransition>
      <section className="hero photo-hero photo-hero--home" aria-labelledby="home-hero-title">
        <div className="hero__bg-wrap">
          <img src={heroBg} alt="" className="hero__bg-img" fetchPriority="high" />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content container">
          <span className="hero__badge">Premium Quality <span aria-hidden="true">•</span> Global Standards</span>
          <h1 className="hero__title" id="home-hero-title">
            Connecting India’s Finest<br />
            <em>to the World.</em>
          </h1>
          <p className="hero__subtitle">
            Agricultural commodities, food products and value-added ingredients for global buyers.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="btn btn-primary">Explore Products <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-outline"><MessageCircle size={16} /> Get Quote</Link>
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="NAZ Global in numbers">
        <div className="container">
          <dl className="stats-grid">
            {stats.map(({ icon: Icon, value, label }) => (
              <div className="stat-card" key={label}>
                <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="about-section" aria-labelledby="home-about-title">
        <div className="container about-container-full">
          <div className="about-split__visual">
            <img src={aboutTeam} alt="Illustration of a NAZ Global food export warehouse" loading="lazy" />
          </div>
          <div className="about-split__text">
            <span className="home-section-label">About Us</span>
            <h2 className="home-section-heading" id="home-about-title">
              Connecting Markets. Delivering Quality. Building Trust.
            </h2>
            <p>
              Headquartered in Chennai, Tamil Nadu, NAZ Global Ventures Pvt. Ltd. is an international food trading and export company serving buyers in 25+ countries across four continents, with operations in India, the UAE and Malaysia.
            </p>
            <Link to="/about" className="btn about-cta-btn">Know More About Us <ArrowRight size={16} /></Link>
          </div>
          <ul className="about-features">
            {aboutFeatures.map(({ icon: Icon, label }) => (
              <li key={label}><span><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>{label}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== PRODUCTS GRID ===== */}
      <section className="section products-section">
        <div className="container">
          <div className="products-section__header-row">
            <ScrollReveal className="products-section__header-left">
              <span className="home-section-label">OUR PRODUCTS</span>
              <h2 className="home-section-heading">
                Premium Quality Products<br />
                Sourced From The Finest Farms
              </h2>
            </ScrollReveal>
            <ScrollReveal className="products-section__header-right" delay={0.1}>
              <Link to="/products" className="products-section__view-all-btn">
                View All Products <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>

          <div className="product-category-grid">
            {productCategories.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={i * 0.05}>
                <Link to={cat.to} className="product-category-card">
                  <div className="product-category-card__image-container">
                    <img src={cat.image} alt="" loading="lazy" className="product-category-card__image" />
                  </div>
                  <div className="product-category-card__content">
                    <h3 className="product-category-card__title">
                      {cat.name.split('\n').map((line, idx) => (
                        <span key={idx} className="product-category-card__title-line">
                          {line}
                          {idx < cat.name.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </h3>
                    <span className="product-category-card__arrow"><ArrowRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      <section className="home-services" aria-labelledby="home-services-title">
        <div className="container private-split">
          <div className="private-split__text">
            <span className="home-section-label">Our Services</span>
            <h2 className="home-section-heading" id="home-services-title">
              Custom Business Services for <em>Global Brands</em>
            </h2>
            <p>We support international buyers with sourcing, wholesale supply, private-label development, packaging and shipping.</p>
            <ul className="private-features">
              {['Direct Agricultural Sourcing', 'Custom Export Packaging', 'Private Labelling', 'Quality Inspection', 'Bulk Wholesale Supply', 'International Shipping'].map(feature => (
                <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
              ))}
            </ul>
            <Link to="/services" className="btn btn-primary">Explore Services <ArrowRight size={16} /></Link>
          </div>
          <img className="private-split__visual" src={privateLabel} alt="Sample private-label rice packaging in green, blue, and orange" loading="lazy" />
          <div className="home-services__markets">
            <h3><Globe size={26} strokeWidth={1.5} aria-hidden="true" /> Global Export Presence</h3>
            <p>We export to 25+ countries across Asia, the Middle East, Africa and Europe.</p>
            <ul>
              {exportMarkets.map(({ name, flag, detail }) => (
                <li key={name}>
                  <Link to="/export">
                    <span className="home-services__market-icon" aria-hidden="true">{flag || <Globe size={23} strokeWidth={1.5} />}</span>
                    <span>{name}{detail && <small>{detail}</small>}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="regions-section" aria-labelledby="home-reach-title">
        <div className="container">
          <div className="regions-header">
            <span className="home-section-label">Our Reach</span>
            <h2 className="home-section-heading" id="home-reach-title">Global Export <span>Presence</span></h2>
            <p>We export to 25+ countries across Asia, the Middle East, Africa, and Europe.</p>
          </div>

          <ul className="regions-grid">
            {reachLocations.map(({ icon: Icon, name, role, location }) => (
              <li className="region-card" key={name}>
                <Icon className="region-card__icon" size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{role}</p>
                <div className="region-card__location">
                  <MapPin size={15} aria-hidden="true" /> {location}
                </div>
              </li>
            ))}
          </ul>

          <Link to="/export" className="btn about-cta-btn regions-section__link">
            View Export Operations <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="home-portfolio" aria-labelledby="home-portfolio-title">
        <div className="container">
          <span className="home-section-label">Our Brands</span>
          <h2 className="home-section-heading" id="home-portfolio-title">Our Brand Portfolio</h2>
          <p className="home-portfolio__tagline">Distinct Brands. One Trust.</p>
          <p>Our brand portfolio represents our commitment to quality, product identity and customer satisfaction.</p>
          <div className="home-portfolio__slider" ref={brandSlider}>
            <button type="button" className="home-portfolio__nav" onClick={() => changeBrand(-1)} aria-label="Previous brand">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <ul className="home-portfolio__list" ref={brandTrack} tabIndex={0} aria-label="Brand portfolio slides">
              {brandPortfolio.map(({ name, logo, image }) => (
                <li key={name}>
                  <div className="home-portfolio__card">
                    <img className="home-portfolio__photo" src={image} alt="" loading="lazy" />
                    <div className="home-portfolio__logo">
                      {logo && <img src={logo} alt="" width="62" height="62" loading="lazy" />}
                    </div>
                    <h3>{name}</h3>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" className="home-portfolio__nav" onClick={() => changeBrand(1)} aria-label="Next brand">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="home-portfolio__closing">Different Identities. Shared Values. One Commitment to Quality.</p>
        </div>
      </section>

      <div className="home-trust">
        <div className="container home-trust__grid">
          <section className="home-trust__advantages" aria-labelledby="home-advantages-title">
            <span className="home-section-label">Why Choose NAZ Global</span>
            <h2 className="home-section-heading" id="home-advantages-title">Our Core Advantages</h2>
            <ul className="home-advantages">
              {advantages.map(({ icon: Icon, label, detail }) => (
                <li key={label}>
                  <span className="home-advantages__icon"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
                  <div>
                    <h3>{label}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="home-trust__partners" aria-labelledby="home-partners-title">
            <h2 className="home-section-label" id="home-partners-title">What Our Partners Say</h2>
            <div className="testimonials-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testIdx}
                  className="testimonial-card"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="testimonial-stars">
                    {Array(testimonials[testIdx].rating).fill(0).map((_, i) => (
                      <Star key={i} size={18} fill="var(--gold)" color="var(--gold)" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonials[testIdx].text}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">
                      {testimonials[testIdx].name[0]}
                    </div>
                    <div>
                      <strong>{testimonials[testIdx].name}</strong>
                      <span>{testimonials[testIdx].role}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="testimonial-controls">
                <button onClick={() => setTestIdx(i => (i - 1 + testimonials.length) % testimonials.length)} className="testimonial-btn" aria-label="Previous testimonial">
                  <ChevronLeft size={20} />
                </button>
                <div className="testimonial-dots">
                  {testimonials.map((_, i) => (
                    <button key={i} className={`testimonial-dot${i === testIdx ? ' active' : ''}`} onClick={() => setTestIdx(i)} aria-label={`Show testimonial ${i + 1}`} aria-pressed={i === testIdx} />
                  ))}
                </div>
                <button onClick={() => setTestIdx(i => (i + 1) % testimonials.length)} className="testimonial-btn" aria-label="Next testimonial">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="home-partner-cta" aria-labelledby="home-cta-title">
        <div className="container">
          <div className="home-partner-cta__banner">
            <img src={ctaArtwork} alt="" loading="lazy" />
            <div className="home-partner-cta__content">
              <h2 id="home-cta-title">Ready to Partner with <span>NAZ Global?</span></h2>
              <p>Whether you need premium products, private labelling or complete export solutions, our team is here to support your global business.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

    </PageTransition>
  )
}
