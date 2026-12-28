const MEASURES = [
  { word: 'Bladder capacity', text: 'How much urine your bladder can hold.' },
  { word: 'Bladder pressure', text: 'How pressure changes as the bladder fills and empties.' },
  { word: 'Urine flow rate', text: 'How quickly urine passes through the urinary tract.' },
  { word: 'Bladder muscle activity', text: 'How effectively the bladder muscles contract.' },
  { word: 'Bladder emptying', text: 'Whether urine remains in the bladder after urination.' },
]

export default function AboutUrodynamics() {
  return (
    <section id="about" className="section-y bg-paper" aria-labelledby="about-heading">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="self-center">
          <p data-reveal className="t-eyebrow">About the test</p>
          <h2 id="about-heading" data-lines className="t-h2 mt-3">
            What Is Urodynamic Testing?
          </h2>
          <p data-reveal className="mt-4 max-w-lg leading-relaxed">
            Urodynamic testing is a group of diagnostic procedures that assess how your lower urinary tract, especially
            the bladder and urethra, functions.
          </p>
          <p data-reveal className="mt-3 max-w-lg leading-relaxed text-muted">
            Your bladder stores urine and empties it when you urinate. If these functions are affected, you may
            experience frequent urination, urine leakage, difficulty passing urine or incomplete bladder emptying.
          </p>
        </div>

        <div className="self-center">
          <p data-reveal className="leading-relaxed">
            A urodynamic study helps evaluate these functions by measuring different factors, including:
          </p>
          <ul data-stagger className="mt-5 divide-y divide-line border-y border-line">
            {MEASURES.map(({ word, text }) => (
              <li data-item key={word} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <strong className="font-display text-lg font-semibold text-navy-900">{word}:</strong>
                <span className="text-muted">{text}</span>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-5 leading-relaxed">
            Your urologist will recommend the appropriate investigation depending on your symptoms and medical history.
          </p>
        </div>
      </div>
    </section>
  )
}
