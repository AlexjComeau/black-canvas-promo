import { marqueeItems } from '../data/site'

// Each half repeats the items enough to span a wide viewport. Two identical
// halves plus a -50% translate give a seamless, gap-free loop.
const half = [...marqueeItems, ...marqueeItems, ...marqueeItems]

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-4 text-canvas">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((dup) => (
          <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {half.map((item, i) => (
              <li key={`${dup}-${i}`} className="flex items-center">
                <span className="px-6 text-lg font-semibold uppercase tracking-wide sm:text-xl">
                  {item}
                </span>
                <span className="text-accent" aria-hidden="true">
                  /
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
