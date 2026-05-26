import { useState } from 'react'
import { newsletter } from '../data/site'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section className="container-bcp py-16 sm:py-20">
      <div className="overflow-hidden rounded-3xl bg-ink px-6 py-12 text-canvas sm:px-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="display text-4xl sm:text-5xl">{newsletter.headline}</h2>
            <p className="mt-3 max-w-md text-canvas/70">{newsletter.subtext}</p>
          </div>
          <div>
            {done ? (
              <p
                role="status"
                className="rounded-2xl bg-canvas/10 px-6 py-5 text-base font-medium text-canvas ring-1 ring-canvas/20"
              >
                You are on the list. Watch your inbox for the next drop.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email.trim()) setDone(true)
                }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  aria-label="Email address"
                  className="w-full rounded-full bg-canvas/10 px-5 py-3.5 text-canvas placeholder:text-canvas/50 outline-none ring-1 ring-canvas/20 transition focus:ring-2 focus:ring-accent"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
                >
                  {newsletter.cta}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
