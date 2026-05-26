import { Mail } from 'lucide-react'
import { brand, socials, topBarLinks } from '../data/site'

export default function TopBar() {
  return (
    <div className="hidden border-b border-ink/10 bg-canvas text-ink lg:block">
      <div className="container-bcp flex h-10 items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center gap-2 font-medium transition-opacity hover:opacity-70"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {brand.email}
          </a>
          <span className="h-3 w-px bg-ink/15" aria-hidden="true" />
          <ul className="flex items-center gap-3 text-ink/55">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex items-center gap-5 font-medium">
          {topBarLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-opacity hover:opacity-70">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
