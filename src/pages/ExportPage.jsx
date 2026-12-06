import { capacityNote } from '../data/exportCatalogue'
import { Link } from 'react-router-dom'
import { ArrowRight, Ship, FileText, Package, CheckCircle, Truck, Globe, MapPin, Wheat, Factory } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import exportContainer from '../assets/hero-export-v2.webp'
import './ExportPage.css'

const operationalHubs = [
  { name: 'India', role: 'Head Office & Sourcing', description: 'Chennai, Tamil Nadu' },
  { name: 'UAE', role: 'Regional Distribution', description: 'Al Hamriya, Dubai' },
  { name: 'Malaysia', role: 'Southeast Asia Operations', description: 'Petaling Jaya, Selangor' },
]

const shippingSteps = [
  { step: 1, title: 'Order Confirmation', desc: 'Receive and confirm purchase order with specifications, delivery terms, and pricing.', icon: FileText },
  { step: 2, title: 'Sourcing & Production', desc: 'Source agricultural products directly and coordinate cleaning, sorting and processing.', icon: Package },
  { step: 3, title: 'Quality Inspection', desc: 'Inspect and grade products against buyer specifications before dispatch.', icon: CheckCircle },
  { step: 4, title: 'Documentation', desc: 'Coordinate export documents and confirm destination-market certificate requirements.', icon: FileText },
  { step: 5, title: 'Container Loading', desc: 'Plan container loading based on packing, product density and permitted payload.', icon: Ship },
  { step: 6, title: 'Shipping & Delivery', desc: 'Coordinate international shipping and global distribution support.', icon: Truck },
]

const supplyCapabilities = [
  { icon: Wheat, title: 'Direct Agricultural Sourcing' },
  { icon: CheckCircle, title: 'Quality Inspection & Product Grading' },
  { icon: Factory, title: 'Cleaning, Sorting & Processing' },
  { icon: Package, title: 'Bulk Wholesale Supply' },
  { icon: Package, title: 'Retail & Consumer Packaging' },
  { icon: FileText, title: 'Private Label Development' },
  { icon: Package, title: 'Customised Export Packaging' },
  { icon: Ship, title: 'International Shipping & Logistics' },
  { icon: FileText, title: 'Export Documentation & Coordination' },
  { icon: Globe, title: 'Global Distribution Support' },
]

export default function ExportPage() {
  return (
    <PageTransition>
      {/* ===== HERO ===== */}
      <section className="export-page-hero photo-hero">
        <div className="export-page-hero__container photo-hero__frame">
          <ScrollReveal className="export-page-hero__text photo-hero__copy">
            <span className="export-page-hero__script">Global Operations</span>
            <h1 className="export-page-hero__title">
              From India's Farms<br />
              to <span>World's Tables</span>
            </h1>
            <p className="export-page-hero__desc photo-hero__subtitle">
              Reliable end-to-end export operations spanning sea freight, air cargo, and multimodal logistics to 25+ countries worldwide.
            </p>

            <div className="export-page-hero__trust">
              <div className="export-page-hero__trust-item">
                <div className="export-page-hero__trust-icon">
                  <Ship size={16} strokeWidth={2.5} />
                </div>
                <div className="export-page-hero__trust-text">
                  <h4>Sea &amp; Air Freight</h4>
                  <p>Flexible Shipping Routes</p>
                </div>
              </div>

              <div className="export-page-hero__trust-item">
                <div className="export-page-hero__trust-icon">
                  <Globe size={16} strokeWidth={2.5} />
                </div>
                <div className="export-page-hero__trust-text">
                  <h4>Global Network</h4>
                  <p>Spanning 25+ Countries</p>
                </div>
              </div>

              <div className="export-page-hero__trust-item">
                <div className="export-page-hero__trust-icon">
                  <FileText size={16} strokeWidth={2.5} />
                </div>
                <div className="export-page-hero__trust-text">
                  <h4>Clear Documentation</h4>
                  <p>Complete Compliance</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="export-page-hero__visual photo-hero__visual">
            <img src={exportContainer} alt="NAZ Global Export Logistics" />
          </div>
        </div>
      </section>

      {/* ===== GLOBAL NETWORK SECTION (NO MAP) ===== */}
      <section className="section section-cream" id="network">
        <div className="container">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: 'var(--section-heading-gap)' }}>
            <span className="section-label">Our Reach</span>
            <h2 className="section-title">Our <span>Export Network</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Strategic global offices and a robust distribution footprint spanning multiple continents and regions.
            </p>
          </ScrollReveal>

          {/* Core Hubs Cards */}
          <div className="network-hubs-title">
            <h3><span>Operational</span> Hubs &amp; Offices</h3>
          </div>

          <div className="network-hubs-grid">
            {operationalHubs.map((c, i) => (
              <ScrollReveal key={c.name} delay={i * 0.1}>
                <div className="hub-card">
                  <div className="hub-card__pin">
                    <MapPin size={22} strokeWidth={1.5} />
                  </div>
                  <div className="hub-card__content">
                    <h4>{c.name}</h4>
                    <span className="hub-role">{c.role}</span>
                    <p className="hub-desc">
                      {c.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Regional Export Destinations Grid */}
          <div className="network-destinations-title">
            <h3><span>Export</span> Destinations</h3>
          </div>

          <div className="destinations-grid">
            {[
              {
                region: 'Middle East & Gulf (GCC)',
                countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait']
              },
              {
                region: 'Asia-Pacific',
                countries: ['Malaysia', 'Singapore', 'Indonesia', 'Sri Lanka', 'Bangladesh', 'Nepal', 'China', 'Japan', 'Vietnam', 'Philippines']
              },
              {
                region: 'Europe, Africa & Americas',
                countries: ['United Kingdom', 'Netherlands', 'Spain', 'USA', 'Selected African markets']
              }
            ].map((reg, idx) => (
              <ScrollReveal key={reg.region} delay={idx * 0.1}>
                <div className="region-column">
                  <div className="region-header">
                    <h4>{reg.region}</h4>
                    <span className="region-count">{reg.countries.length} Markets</span>
                  </div>
                  <div className="region-countries-list">
                    {reg.countries.map(country => (
                      <div key={country} className="destination-item">
                        <span className="destination-dot"></span>
                        <span className="destination-name">{country}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      <section className="section section-white export-process" id="export-process" aria-labelledby="export-process-title">
        <div className="container">
          <header className="export-process__heading">
            <span className="section-label">How We Export</span>
            <h2 className="section-title" id="export-process-title">Our <span>Export Process</span></h2>
            <p className="section-subtitle">See what happens at each stage, from order confirmation to delivery.</p>
          </header>

          <ol className="export-process__steps" aria-label="Export process steps">
            {shippingSteps.map(({ step, title, desc, icon: Icon }) => (
              <li className="export-process__step" key={step}>
                <span className="export-process__chevron" aria-hidden="true">
                  <Icon size={23} strokeWidth={1.6} />
                </span>
                <span className="export-process__number" aria-hidden="true">{String(step).padStart(2, '0')}</span>
                <div className="export-process__step-copy">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== CERTIFICATIONS ===== */}
      <section className="section section-light">
        <div className="container">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: 'var(--section-heading-gap)' }}>
            <span className="section-label">Shipment Planning</span>
            <h2 className="section-title">Export Requirements &amp; <span>Container Capacity</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>{capacityNote}</p>
            <Link to="/products" className="btn btn-outline btn-lg export-specifications-btn">View Product Specifications</Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-green export-capabilities" id="supply-export-capabilities" aria-labelledby="supply-export-title">
        <div className="container">
          <h2 className="section-title" id="supply-export-title">Our Supply &amp; <span>Export Capabilities</span></h2>
          <ul className="export-capabilities__grid">
            {supplyCapabilities.map(({ icon: Icon, title }) => (
              <li className="supply-card card-glass" key={title}>
                <span className="supply-card__icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{title}</h3>
              </li>
            ))}
          </ul>
          <Link to="/contact#contact-form" className="btn btn-gold btn-lg">Start Your Export Enquiry <ArrowRight size={18} /></Link>
        </div>
      </section>
    </PageTransition>
  )
}
