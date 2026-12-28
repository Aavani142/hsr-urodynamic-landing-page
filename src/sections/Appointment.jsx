import { useRef } from 'react'
import { MapPin, Phone } from 'lucide-react'
import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import { WhatsAppIcon } from '../components/SocialIcon'
import { CLINIC, whatsappLink } from '../data/clinic'

export default function Appointment() {
  const formRef = useRef(null)

  // The form sits in this section, so take people to it rather than opening the popup on top of it.
  const goToForm = () => {
    formRef.current?.scrollIntoView({ block: 'center' })
    formRef.current?.querySelector('input')?.focus({ preventScroll: true })
  }

  return (
    <section id="contact" className="section-y bg-paper" aria-labelledby="appointment-heading">
      <div className="container-page">
        <div data-reveal className="grid grid-cols-1 gap-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="t-eyebrow">Book an appointment</p>
            <h2 id="appointment-heading" className="t-h2 mt-3">
              Book Your Urodynamic Test in Bangalore
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed text-muted">
              <p>
                Persistent urinary problems should not be ignored, especially when they begin affecting your sleep, work
                or daily activities.
              </p>
              <p>
                If you have been advised to undergo a uroflowmetry test or a complete urodynamic study, HSR Urology
                Clinic can help you understand the available investigations and appointment process.
              </p>
              <p>Contact the clinic to enquire about test availability, pricing and preparation requirements.</p>
            </div>
            <p className="mt-5 text-navy-900">
              <strong className="font-semibold">HSR Urology Clinic, HSR Layout, Bangalore</strong>
              <span className="mt-1 block">
                Call:{' '}
                <a href={CLINIC.phoneHref} className="link-underline font-semibold">
                  {CLINIC.phoneDisplay}
                </a>
              </span>
            </p>
            <p className="mt-4 leading-relaxed">Take the next step towards understanding your bladder health.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={goToForm} size="sm">
                Book an Appointment
              </Button>
              <Button href={CLINIC.phoneHref} variant="dark" size="sm" icon={Phone}>
                Call Now
              </Button>
              <Button href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" variant="outline" size="sm" icon={MapPin}>
                Get Directions
              </Button>
              <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="whatsapp" size="sm" icon={WhatsAppIcon}>
                WhatsApp Us
              </Button>
            </div>
          </div>

          <div id="appointment-form" ref={formRef}>
            <ContactForm source="contact-section" />
          </div>
        </div>
      </div>
    </section>
  )
}
