import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { brand, faqs, faqTitle } from '../data/site'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="container-bcp py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="display text-4xl sm:text-5xl">{faqTitle}</h2>
          <p className="mt-4 text-ink/55">
            Couldn&apos;t find what you were looking for? Write to us at
          </p>
          <a
            href={`mailto:${brand.email}`}
            className="mt-1 inline-block font-semibold underline underline-offset-4 hover:opacity-70"
          >
            {brand.email}
          </a>
        </div>

        <ul className="border-t border-ink/10">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i
            return (
              <li key={f.q} className="border-b border-ink/10">
                <button
                  type="button"
                  id={`faq-button-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-lg font-semibold">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  aria-hidden={!isOpen}
                  className={`grid overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'
                  }`}
                >
                  <p className="min-h-0 max-w-xl text-ink/65">{f.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
