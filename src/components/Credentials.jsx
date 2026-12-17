import { ChevronLeft, ChevronRight } from 'lucide-react'
import useLogoCarousel from './useLogoCarousel'
import governmentOfIndia from '../assets/credentials/government-of-india.png'
import halalIndia from '../assets/credentials/halal-india.png'
import iso22000 from '../assets/credentials/iso-22000.png'
import ukiaf from '../assets/credentials/ukiaf.png'
import iso9001 from '../assets/credentials/iso-9001.png'
import msme from '../assets/credentials/msme.png'
import makeInIndia from '../assets/credentials/make-in-india.png'
import fssai from '../assets/credentials/fssai.png'
import spicesBoard from '../assets/credentials/spices-board-india.png'
import apeda from '../assets/credentials/apeda.png'
import './Credentials.css'

const credentials = [
  ['Government of India', governmentOfIndia],
  ['Halal India', halalIndia],
  ['ISO 22000:2018', iso22000, 'Food Safety Management System'],
  ['UKIAF', ukiaf, 'Accreditation'],
  ['ISO 9001:2015', iso9001, 'Quality Management System'],
  ['MSME', msme, 'Government of India'],
  ['Make in India', makeInIndia],
  ['FSSAI', fssai, 'Food Safety and Standards Authority of India'],
  ['Spices Board of India', spicesBoard],
  ['APEDA', apeda, 'Agricultural and Processed Food Products Export Development Authority'],
]

export default function Credentials() {
  const { sliderRef, trackRef, move } = useLogoCarousel()

  return (
    <section id="certifications" className="section credentials" aria-labelledby="credentials-title">
      <div className="container">
        <header className="credentials__intro">
          <span className="section-label">Quality &amp; Compliance</span>
          <h2 className="section-title" id="credentials-title">Certifications, Registrations &amp; Recognitions</h2>
          <p className="credentials__description">
            Explore the food safety and quality standards, registrations, and industry recognitions associated with our export operations.
          </p>
        </header>
        <div className="home-portfolio__slider" ref={sliderRef}>
          <button type="button" className="home-portfolio__nav" onClick={() => move(-1)} aria-label="Previous credential">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <ul className="home-portfolio__list credentials__logos" ref={trackRef} tabIndex={0} aria-label="Credential logos">
            {credentials.map(([name, logo, description]) => (
              <li key={name}>
                <img src={logo} alt="" loading="lazy" />
                <div>
                  <strong>{name}</strong>
                  {description && <p>{description}</p>}
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="home-portfolio__nav" onClick={() => move(1)} aria-label="Next credential">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
