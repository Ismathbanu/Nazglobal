import { useState } from 'react'
import { exportCatalogue } from '../data/exportCatalogue'
import { offices, enquiryEmail } from '../data/company'
import contactHeroImage from '../assets/hero-contact-v2.webp'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import './ContactPage.css'

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [submission, setSubmission] = useState(null)

  const onSubmit = async ({ name, company, email, phone, country, productCategory, quantity, message, _gotcha }) => {
    setSubmission(null)

    try {
      const response = await fetch('https://simply-email.majesticuser.workers.dev/f/sf_wdcj2jjxthch564t', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          company_name: company,
          email,
          phone,
          country,
          product_category: productCategory,
          required_quantity: quantity,
          message,
          _gotcha,
        }),
      })
      const data = await response.json()

      if (!response.ok || data.ok !== true) {
        setSubmission({
          ok: false,
          message: [data.message, ...(Array.isArray(data.errors) ? data.errors : [])].filter(Boolean).join(' ')
            || 'Your enquiry could not be sent. Please try again.',
        })
        return
      }

      reset()
      setSubmission({ ok: true, message: data.message || 'Your enquiry was sent successfully.' })
    } catch {
      setSubmission({ ok: false, message: 'We could not confirm your enquiry was sent. Please try again or email us directly.' })
    }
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
            <span className="photo-hero__script">Get In Touch</span>
            <h1 className="photo-hero__heading">
              Let’s <span>Build Global Connections.</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section section-cream">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <ScrollReveal>
              <div className="contact-form-wrap" id="contact-form">
                <h2 className="section-title" style={{ marginBottom: 8 }}>
                  Send an <span>Enquiry</span>
                </h2>
                <p style={{ color: 'var(--gray)', marginBottom: 32, fontSize: '0.9rem' }}>
                  Tell us what you need and our team will get back to you.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-name">Full Name *</label>
                      <input
                        id="enquiry-name"
                        {...register('name', { required: 'Full Name is required' })}
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                      />
                      {errors.name && <span id="enquiry-name-error" className="form-error">{errors.name.message}</span>}
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-company">Company Name</label>
                      <input
                        id="enquiry-company"
                        {...register('company')}
                        type="text"
                        placeholder="Your company"
                        autoComplete="organization"
                      />
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-email">Email Address *</label>
                      <input
                        id="enquiry-email"
                        {...register('email', { required: 'Email Address is required' })}
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "enquiry-email-error" : undefined}
                      />
                      {errors.email && <span id="enquiry-email-error" className="form-error">{errors.email.message}</span>}
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-phone">Phone Number *</label>
                      <input
                        id="enquiry-phone"
                        {...register('phone', { required: 'Phone Number is required' })}
                        type="tel"
                        placeholder="+1 234 567 890"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
                      />
                      {errors.phone && <span id="enquiry-phone-error" className="form-error">{errors.phone.message}</span>}
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-country">Country *</label>
                      <input
                        id="enquiry-country"
                        {...register('country', { required: 'Country is required' })}
                        type="text"
                        placeholder="Your country"
                        autoComplete="country-name"
                        required
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? "enquiry-country-error" : undefined}
                      />
                      {errors.country && <span id="enquiry-country-error" className="form-error">{errors.country.message}</span>}
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="enquiry-productCategory">Product Category *</label>
                      <select
                        id="enquiry-productCategory"
                        {...register('productCategory', { required: 'Product Category is required' })}
                        required
                        aria-invalid={Boolean(errors.productCategory)}
                        aria-describedby={errors.productCategory ? "enquiry-productCategory-error" : undefined}
                      >
                        <option value="">Select a product category</option>
                        {exportCatalogue.map(({ id, name }) => <option key={id} value={name}>{name}</option>)}
                        <option>Other</option>
                      </select>
                      {errors.productCategory && <span id="enquiry-productCategory-error" className="form-error">{errors.productCategory.message}</span>}
                    </div>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="enquiry-quantity">Required Quantity</label>
                    <input
                      id="enquiry-quantity"
                      {...register('quantity')}
                      type="text"
                      placeholder="e.g., 10 MT or 1 container"
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="enquiry-message">Message / Specific Requirement *</label>
                    <textarea
                      id="enquiry-message"
                      {...register('message', { required: 'Message / Specific Requirement is required' })}
                      placeholder="Tell us what you need"
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "enquiry-message-error" : undefined}
                      rows={5}
                    />
                    {errors.message && <span id="enquiry-message-error" className="form-error">{errors.message.message}</span>}
                  </div>
                  <div hidden>
                    <input {...register('_gotcha')} tabIndex={-1} autoComplete="off" />
                  </div>
                  <button type="submit" className="btn btn-gold btn-lg contact-form__submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending…' : 'Submit Enquiry'} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  {submission && (
                    <p className={submission.ok ? undefined : 'form-error'} role={submission.ok ? 'status' : 'alert'}>
                      {submission.message}
                    </p>
                  )}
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
