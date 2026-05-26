import { Quote, Star } from 'lucide-react'
import { ratingLine, testimonials, testimonialsTitle } from '../data/site'

export default function Testimonials() {
  return (
    <section id="reviews" className="container-bcp py-16 sm:py-20">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="display text-4xl sm:text-5xl">{testimonialsTitle}</h2>
        <div className="flex items-center gap-2">
          <div className="flex" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-ink text-ink" />
            ))}
          </div>
          <span className="text-sm font-medium text-ink/70">{ratingLine}</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col rounded-2xl border border-ink/10 bg-canvas p-6"
          >
            <Quote className="h-7 w-7 fill-ink text-ink" aria-hidden="true" />
            <blockquote className="mt-4 flex-1 text-ink/80">{t.quote}</blockquote>
            <figcaption className="mt-6 border-t border-ink/10 pt-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-ink/55">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
