import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { brandPortfolio } from '../data/brandPortfolio'
import brandsHeroBg from '../assets/hero-brands-v2.webp'
import './BrandsPage.css'

export default function BrandsPage() {
  return (
    <PageTransition>
      {/* ===== HERO ===== */}
      <section className="brands-page-hero photo-hero">
        <div className="brands-page-hero__container photo-hero__frame">
          <ScrollReveal className="brands-page-hero__text photo-hero__copy">
            <span className="brands-page-hero__script">Our Brand Portfolio</span>
            <h1 className="brands-page-hero__title">
              Distinct Brands.<br />One <span>Trust.</span>
            </h1>
            <p className="brands-page-hero__desc">
              Our brand portfolio represents our commitment to quality, product identity and customer satisfaction.
            </p>

            <div className="brands-page-hero__trust">
              {brandPortfolio.map(({ name }) => (
                <div className="brands-page-hero__trust-item" key={name}>
                  <div className="brands-page-hero__trust-icon"><Star size={16} aria-hidden="true" /></div>
                  <div className="brands-page-hero__trust-text"><h4>{name}</h4></div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="brands-page-hero__visual photo-hero__visual">
            <img src={brandsHeroBg} alt="NAZ Global Brand Portfolio" />
          </div>
        </div>
      </section>

      {/* ===== BRAND OVERVIEW CARDS ===== */}
      <section className="section section-white">
        <div className="container">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: 'var(--section-heading-gap)' }}>
            <span className="section-label">At a Glance</span>
            <h2 className="section-title">Our <span>Brand Portfolio</span></h2>
          </ScrollReveal>
          <div className="brands-overview-grid">
            {brandPortfolio.map((brand, i) => (
              <ScrollReveal key={brand.name} delay={i * 0.12}>
                <div className="brand-overview-card">
                  <div className="brand-overview-card__visual">
                    <img src={brand.image} alt="" loading="lazy" />
                  </div>
                  <div className="brand-overview-card__body">
                    <h3>{brand.name}</h3>
                    {brand.logo && <img src={brand.logo} alt="" width="36" height="36" />}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 24 }}>Different Identities. Shared Values. One Commitment to Quality.</p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section section-white">
        <div className="container">
          <ScrollReveal className="brand-cta-box" style={{ background: 'var(--grad-green)', color: 'var(--white)', padding: 'var(--section-py) var(--container-px)', borderRadius: 'var(--radius-xl)', textAlign: 'center' }}>
            <span className="section-label" style={{ color: 'var(--gold)', position: 'relative', zIndex: 2 }}>B2B & Distribution</span>
            <h2 className="section-title" style={{ color: 'var(--white)', marginBottom: 20, position: 'relative', zIndex: 2 }}>Interested in Distributing Our Brands?</h2>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.8)', margin: '0 auto 36px', maxWidth: '600px', position: 'relative', zIndex: 2 }}>
              We partner with established distributors, retail chains, and wholesale importers worldwide to supply our premium product range.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
              <Link to="/contact" className="btn btn-gold btn-lg">Become a Partner</Link>
              <Link to="/contact" className="btn btn-outline btn-lg">Request Product Catalog</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  )
}
