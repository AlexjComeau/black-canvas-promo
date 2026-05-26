import { Mail } from 'lucide-react'
import { brand, footer, socials } from '../data/site'

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-canvas">
      <div className="container-bcp py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl uppercase leading-none">
              {brand.short}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-xs font-display text-xl uppercase leading-tight text-canvas/90 sm:text-2xl">
              {footer.tagline}
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-canvas/75 transition-colors hover:text-canvas"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {brand.email}
            </a>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.header} aria-label={col.header}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-canvas/40">
                {col.header}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-canvas/75 transition-colors hover:text-canvas"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-canvas/10">
        <div className="container-bcp flex flex-col gap-3 py-5 text-sm text-canvas/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <ul className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-canvas">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative h-[13vw] overflow-hidden" aria-hidden="true">
        <p className="absolute inset-x-0 -bottom-[2.5vw] whitespace-nowrap text-center font-display text-[16vw] uppercase leading-none tracking-tight text-canvas">
          {brand.short}
        </p>
      </div>
    </footer>
  )
}
