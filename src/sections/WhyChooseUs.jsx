import { MapPin, Phone } from 'lucide-react'
import Button from '../components/Button'
import CtaBanner from '../components/CtaBanner'
import { useContactModal } from '../context/contactModal'
import { CLINIC } from '../data/clinic'

const REASONS = [
  {
    title: 'Initial Consultation and Symptom Assessment',
    text: 'Your visit begins with a discussion about your urinary symptoms, medical history and previous treatments. Our urologist evaluates your concerns before recommending the appropriate urodynamic investigation.',
  },
  {
    title: 'Personalised Testing Approach',
    text: 'Every patient has different urinary concerns. Based on your symptoms, the urologist recommends the required investigation, whether it is a uroflowmetry test or a detailed urodynamic study.',
  },
  {
    title: 'Patient Comfort and Privacy',
    text: 'We understand that urinary investigations can feel uncomfortable or awkward. Our team prioritises your privacy, explains each step and helps you feel at ease throughout the procedure.',
  },
  {
    title: 'Appropriate Diagnostic Equipment',
    text: 'Urodynamic investigations use specialised equipment to assess bladder pressure, urine flow and bladder emptying. These measurements help provide useful information about your urinary function.',
  },
  {
    title: 'Expert Review of Test Results',
    text: 'Once the investigation is complete, your results are reviewed and explained by the urologist. You can understand the findings and discuss the next steps based on your condition.',
  },
  {
    title: 'Guidance on Further Treatment',
    text: 'Based on your test results and symptoms, our urologist discusses suitable treatment options or additional investigations to help address your urinary concerns.',
  },
]

export default function WhyChooseUs() {
  const { openModal } = useContactModal()

  return (
    <section id="why-us" className="section-y bg-white" aria-labelledby="why-heading">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="t-eyebrow">Why choose us</p>
          <h2 id="why-heading" data-lines className="t-h2 mt-3">
            Why Choose HSR Urology Clinic for a Urodynamic Test in Bangalore?
          </h2>
          <p data-reveal className="mt-4 leading-relaxed text-muted">
            At HSR Urology Clinic, we focus on making your urodynamic testing experience comfortable, clear and
            patient-friendly. From understanding your symptoms to explaining your test results, our team guides you
            through each step.
          </p>
        </div>

        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ title, text }, i) => (
            <li data-item key={title} className="rounded-3xl bg-paper p-6 ring-1 ring-line">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay/10 font-display text-sm font-semibold text-clay">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="t-h3">{title}</h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <CtaBanner
          title="Looking for urodynamic testing in Bangalore?"
          text="Connect with HSR Urology Clinic to enquire about the available investigations."
        >
          <Button onClick={openModal} variant="light" size="sm">
            Book an Appointment
          </Button>
          <Button href={CLINIC.phoneHref} variant="outlineLight" size="sm" icon={Phone}>
            Call Now
          </Button>
          <Button href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" variant="outlineLight" size="sm" icon={MapPin}>
            Get Directions
          </Button>
        </CtaBanner>
      </div>
    </section>
  )
}
