import { exportCatalogue, capacityNote } from '../data/exportCatalogue'
import processedImg from '../assets/dry_chillies.png'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import riceImg from '../assets/rice_collection.png'
import pulsesImg from '../assets/pulses_seeds.png'
import spicesImg from '../assets/spices_display.png'
import oilsImg from '../assets/oils_natural.png'
import fruitsImg from '../assets/fruits_vegetables.png'
import datesImg from '../assets/dates_luxury.png'
import productsBannerBg from '../assets/hero-products-port.webp'
import { ShieldCheck, Leaf, PackageCheck } from 'lucide-react'
import './ProductsPage.css'

const images = {
  rice: riceImg,
  pulses: pulsesImg,
  spices: spicesImg,
  oils: oilsImg,
  fruits: fruitsImg,
  dates: datesImg,
  nuts: pulsesImg,
  coconut: oilsImg,
  millets: riceImg,
  processed: processedImg,
}

export default function ProductsPage() {
  const { hash } = useLocation()

  useEffect(() => {
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <PageTransition>
      {/* ===== HERO ===== */}
      <section className="products-page-hero photo-hero">
        <div className="products-page-hero__container photo-hero__frame">
          <ScrollReveal className="products-page-hero__text photo-hero__copy">
            <span className="products-page-hero__script">Premium Quality</span>
            <h1 className="products-page-hero__title">
              Our Premium<br />
              Food <span>Products</span>
            </h1>
            <p className="products-page-hero__desc">
              We source, supply and export agricultural commodities, food products and value-added ingredients.
            </p>

            <div className="products-page-hero__trust">
              <div className="products-page-hero__trust-item">
                <div className="products-page-hero__trust-icon">
                  <ShieldCheck size={16} strokeWidth={2.5} />
                </div>
                <div className="products-page-hero__trust-text">
                  <h4>Agricultural Sourcing</h4>
                  <p>Premium Quality</p>
                </div>
              </div>

              <div className="products-page-hero__trust-item">
                <div className="products-page-hero__trust-icon">
                  <Leaf size={16} strokeWidth={2.5} />
                </div>
                <div className="products-page-hero__trust-text">
                  <h4>Quality Inspection</h4>
                  <p>Product Grading</p>
                </div>
              </div>

              <div className="products-page-hero__trust-item">
                <div className="products-page-hero__trust-icon">
                  <PackageCheck size={16} strokeWidth={2.5} />
                </div>
                <div className="products-page-hero__trust-text">
                  <h4>Export Packaging</h4>
                  <p>Secure Packaging</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="products-page-hero__visual photo-hero__visual">
            <img src={productsBannerBg} alt="NAZ Global Premium Products Banner" />
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS COMPACT GRID SECTION ===== */}
      <section className="products-compact-section">
        <div className="container">
          <div className="products-compact-grid">
            {exportCatalogue.map((cat, i) => (
              <ScrollReveal key={cat.id} id={cat.id} delay={Math.min(i, 3) * 0.08}>
                <div className="compact-category-card">
                  <div className="compact-category-card__image-wrap">
                    <img src={images[cat.id]} alt="" loading="lazy" className="compact-category-card__image" />
                    <div className="compact-category-card__image-overlay" />
                  </div>
                  <div className="compact-category-card__body">
                    <h3 className="compact-category-card__title">{cat.name}</h3>
                    <p className="compact-category-card__desc">{cat.groups[0].items[0]}</p>
                    <details className="catalogue-specs">
                      <summary>View catalogue specifications</summary>
                      <dl>
                        <dt>Origin</dt><dd>{cat.origin}</dd>
                        <dt>Major export markets</dt><dd>{cat.markets}</dd>
                        {cat.groups.map(group => (
                          <div key={group.label}>
                            <dt>{group.label}</dt>
                            <dd><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></dd>
                          </div>
                        ))}
                        <dt>Grades</dt><dd>{cat.grades}</dd>
                        <dt>Packaging</dt><dd>{cat.packaging}</dd>
                        <dt>Estimated container loading</dt><dd>{cat.loading}</dd>
                      </dl>
                      {cat.note && <p>{cat.note}</p>}
                    </details>
                  </div>
                  <div className="compact-category-card__footer">
                    {cat.id === 'dates' ? (
                      <Link to="/dates" className="compact-category-card__btn compact-category-card__btn--dates">
                        Explore Collection <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <Link to="/contact" className="compact-category-card__btn">
                        Request Quote <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="catalogue-capacity-note">{capacityNote}</p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section section-green" style={{ textAlign: 'center' }}>
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title" style={{ color: '#fff', marginBottom: 16 }}>
              Need Custom <span style={{ color: 'var(--gold)' }}>Product Specifications</span>?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 36, maxWidth: 560, margin: '0 auto 36px', fontSize: '1.05rem', lineHeight: 1.8 }}>
              We accommodate custom grades, packaging sizes, and private label requirements for all product categories.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold btn-lg">Request Custom Quote</Link>
              <Link to="/services" className="btn btn-outline btn-lg">Our Services</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  )
}
