import { ArrowUpRight } from 'lucide-react'
import Button from '../components/Button'
import CtaBanner from '../components/CtaBanner'
import { WhatsAppIcon } from '../components/SocialIcon'
import { useContactModal } from '../context/contactModal'
import { whatsappLink } from '../data/clinic'

const SYMPTOMS = [
  { title: 'Frequent Urination', text: 'Needing to pass urine more often than usual, even at night.' },
  { title: 'Sudden Urge to Urinate', text: 'Feeling a strong, sudden need to urinate that is difficult to control.' },
  { title: 'Weak Urine Stream', text: 'Passing urine with a slow, weak or interrupted flow.' },
  { title: 'Difficulty Starting Urination', text: 'Taking longer or straining to start passing urine.' },
  { title: 'Urinary Leakage', text: 'Unexpected urine leakage when coughing, sneezing or exercising.' },
  { title: 'Incomplete Bladder Emptying', text: 'Feeling that some urine remains in your bladder after urinating.' },
  { title: 'Urinary Retention', text: 'Difficulty emptying your bladder or being unable to pass urine.' },
  { title: 'Loss of Bladder Control', text: 'Finding it difficult to control when and how often you urinate.' },
]

export default function Symptoms() {
  const { openModal } = useContactModal()

  return (
    <section id="symptoms" className="section-y bg-white" aria-labelledby="symptoms-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="t-eyebrow">What brings you here today?</p>
          <h2 id="symptoms-heading" data-lines className="t-h2 mt-3">
            When Should You Consider a Urodynamic Test?
          </h2>
          <p data-reveal className="mt-4 leading-relaxed text-muted">
            Experiencing any of these urinary symptoms? A urodynamic test can help identify how well your bladder is
            working and what may be causing the problem.
          </p>
        </div>

        <ul data-stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SYMPTOMS.map(({ title, text }) => (
            <li data-item key={title}>
              {/* The button's ::after covers the card, so the whole card is clickable while h3 and p stay real elements */}
              <div className="group relative flex h-full flex-col rounded-2xl bg-paper p-5 ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="t-h3">
                    <button
                      type="button"
                      onClick={openModal}
                      className="text-left after:absolute after:inset-0 after:rounded-2xl"
                    >
                      {title}
                    </button>
                  </h3>
                  <ArrowUpRight
                    className="h-4.5 w-4.5 shrink-0 text-muted transition-colors group-hover:text-clay"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <CtaBanner title="Not sure where to start?" text="Tell us your symptoms and we will guide you to the right test.">
          <Button onClick={openModal} variant="light" size="sm">
            Book a consultation
          </Button>
          <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="outlineLight" size="sm" icon={WhatsAppIcon}>
            WhatsApp
          </Button>
        </CtaBanner>
      </div>
    </section>
  )
}
