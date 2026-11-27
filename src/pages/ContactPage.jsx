import { offices, enquiryEmail } from '../data/company'
import contactHeroImage from '../assets/hero-contact-v2.webp'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import './ContactPage.css'

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = ({ name, company, email, phone, country, type, message }) => {
    const subject = type || 'Export enquiry'
    const details = [
      ['Name', name], ['Company', company], ['Email', email], ['Phone', phone], ['Country', country],
    ].filter(([, value]) => value).map(([label, value]) => label + ': ' + value)
    const body = [...details, '', message].join('\n')
    window.location.assign('mailto:' + enquiryEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body))
  }

  return (
    <PageTransition>
      {/* Hero */}
      <section className="page-hero photo-hero photo-hero--contact">
        <div className="photo-hero__visual">
          <img src={contactHeroImage} alt="" fetchPriority="high" />
        </div>
        <div className="container page-hero-content photo-hero__frame">
          <ScrollReveal>
            <span className="section-label">Get In Touch</span>
            <h1 className="section-title" style={{ color: '#fff', fontSize: 'clamp(2rem,5vw,3.2rem)' }}>
              Let’s <span style={{ color: 'var(--gold)' }}>Build Global Connections.</span>
            </h1>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.75)' }}>
              For product sourcing, bulk supplies, export partnerships, distribution and private-label enquiries, connect with our team.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section section-cream">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <ScrollReveal>
              <div className="contact-form-wrap">
                <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: 8 }}>
                  Send Us a <span>Message</span>
                </h2>
                <p style={{ color: 'var(--gray)', marginBottom: 32, fontSize: '0.9rem' }}>
                  Fill in your enquiry to open a draft in your email app.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label>Full Name *</label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        placeholder="Your full name"
                        className={errors.name ? 'error' : ''}
                      />
                      {errors.name && <span className="form-error">{errors.name.message}</span>}
                    </div>
                    <div className="contact-form__field">
                      <label>Company Name</label>
                      <input {...register('company')} placeholder="Your company" />
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        {...register('email', { required: 'Email is required' })}
                        placeholder="you@company.com"
                        className={errors.email ? 'error' : ''}
                      />
                      {errors.email && <span className="form-error">{errors.email.message}</span>}
                    </div>
                    <div className="contact-form__field">
                      <label>Phone / WhatsApp</label>
                      <input {...register('phone')} placeholder="+1 234 567 890" />
                    </div>
                  </div>
                  <div className="contact-form__field">
                    <label>Country / Location</label>
                    <input {...register('country')} placeholder="Your country" />
                  </div>
                  <div className="contact-form__field">
                    <label>Inquiry Type</label>
                    <select {...register('type')}>
                      <option value="">Select inquiry type</option>
                      <option>Bulk Product Sourcing</option>
                      <option>Private Labelling</option>
                      <option>Export Partnership</option>
                      <option>Distribution Agreement</option>
                      <option>Sample Request</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div className="contact-form__field">
                    <label>Message *</label>
                    <textarea
                      {...register('message', { required: 'Message is required' })}
                      rows={5}
                      placeholder="Tell us about your requirements, products of interest, quantities, and target markets..."
                      className={errors.message ? 'error' : ''}
                    />
                    {errors.message && <span className="form-error">{errors.message.message}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    Open Email Draft <Send size={18} />
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Info Panel */}
            <div>
              <ScrollReveal delay={0.2}>
                <div className="contact-info-panel">
                  <h3>Quick Contact</h3>
                  <div className="contact-quick-items">
                    <a href={`tel:${offices[0].phone.replace(/\s/g, '')}`} className="contact-quick-item">
                      <div className="contact-quick-item__icon"><Phone size={18} /></div>
                      <div>
                        <strong>Call India Office</strong>
                        <span>{offices[0].phone}</span>
                      </div>
                    </a>
                    <a href={`mailto:${enquiryEmail}`} className="contact-quick-item">
                      <div className="contact-quick-item__icon"><Mail size={18} /></div>
                      <div>
                        <strong>Email Us</strong>
                        <span>{enquiryEmail}</span>
                      </div>
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="contact-response-card">
                  <div className="response-indicator" />
                  <div>
                    <strong>International enquiries</strong>
                    <p>Our export team is available across India, UAE, and Malaysia time zones.</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="section section-white">
        <div className="container">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: 'var(--section-heading-gap)' }}>
            <span className="section-label">Our Locations</span>
            <h2 className="section-title">Global <span>Offices</span></h2>
          </ScrollReveal>
          <div className="offices-grid">
            {offices.map((office, i) => (
              <ScrollReveal key={office.title} delay={i * 0.1}>
                <div className="office-card">
                  <div className="office-card__flag">{office.country.split(' ')[0]}</div>
                  <h3 className="office-card__title">{office.title}</h3>
                  <p className="office-card__country">{office.country.split(' ').slice(1).join(' ')}</p>
                  <div className="office-details">
                    <div className="office-detail">
                      <MapPin size={14} />
                      <span style={{ whiteSpace: 'pre-line' }}>{office.address}</span>
                    </div>
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="office-detail office-detail--link">
                      <Phone size={14} />
                      <span>{office.phone}</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="contact-map-section">
        <iframe
          src="https://maps.google.com/maps?q=Sindur%20Plaza%2C%20Montieth%20Road%2C%20Egmore%2C%20Chennai%20600008&output=embed"
          width="100%"
          height="320"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="NAZ Global Ventures Office Location"
        />
      </section>
    </PageTransition>
  )
}
