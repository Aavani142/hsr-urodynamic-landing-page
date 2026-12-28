import { Phone } from 'lucide-react'
import Button from '../components/Button'
import CtaBanner from '../components/CtaBanner'
import { useContactModal } from '../context/contactModal'
import { CLINIC } from '../data/clinic'

const CONDITIONS = [
  { title: 'Overactive Bladder', text: 'Frequent urination and sudden urges can occur when the bladder contracts unexpectedly.' },
  { title: 'Urinary Incontinence', text: 'Unexpected urine leakage may happen during physical activity or when you feel a sudden urge to urinate.' },
  { title: 'Bladder Dysfunction', text: 'Problems with bladder muscles can make it difficult to store or release urine properly.' },
  { title: 'Urinary Retention', text: 'A feeling of incomplete emptying or difficulty passing urine may indicate urinary retention.' },
  { title: 'Neurogenic Bladder', text: 'Nerve damage or conditions such as diabetes can affect the way your bladder stores and releases urine.' },
  { title: 'Prostate-Related Symptoms', text: 'An enlarged prostate can narrow the urinary passage, leading to a weak stream or difficulty urinating.' },
]

export default function Conditions() {
  const { openModal } = useContactModal()

  return (
    <section id="conditions" className="section-y bg-paper" aria-labelledby="conditions-heading">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p data-reveal className="t-eyebrow">Conditions evaluated</p>
          <h2 id="conditions-heading" data-lines className="t-h2 mt-3">
            Understanding your urinary symptoms
          </h2>
          <p data-reveal className="mt-4 leading-relaxed text-muted">
            Different urinary symptoms may point to different bladder problems. Urodynamic testing helps your urologist find
            out how your bladder is working and what may be causing your symptoms.
          </p>
        </div>

        <ol data-stagger className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
          {CONDITIONS.map(({ title, text }, i) => (
            <li data-item key={title} className="flex gap-4 border-t border-line py-6">
              <span className="font-display text-sm font-semibold text-clay">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="t-h3">{title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="container-page">
        <CtaBanner className="mt-10" title="Concerned about your bladder function?" text="Get guidance from our urologist.">
          <Button onClick={openModal} variant="light" size="sm">
            Consult Our Urologist
          </Button>
          <Button href={CLINIC.phoneHref} variant="outlineLight" size="sm" icon={Phone}>
            Call Now
          </Button>
        </CtaBanner>
      </div>
    </section>
  )
}
