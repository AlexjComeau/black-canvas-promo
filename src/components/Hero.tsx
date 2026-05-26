import { ShoppingBag } from 'lucide-react'
import { hero } from '../data/site'
import Img from './Img'

export default function Hero() {
  return (
    <section id="top" className="container-bcp pt-6 pb-12 sm:pt-10">
      <div className="grid gap-3 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            <Img
              alt="Heavyweight knit detail"
              label="Knitwear"
              tone="light"
              className="aspect-[4/5] rounded-2xl"
            />
            <Img
              alt="Studio tee flat lay"
              label="Studio Tee"
              tone="dark"
              className="aspect-[4/5] rounded-2xl"
            />
          </div>

          <div className="flex flex-1 flex-col justify-end gap-5 pt-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">
              {hero.eyebrow}
            </p>
            <h1 className="display text-5xl sm:text-6xl lg:text-7xl">{hero.headline}</h1>
            <p className="max-w-md text-base text-ink/60">{hero.subhead}</p>
            <div>
              <a href="#shop" className="btn-primary">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {hero.cta}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-[420px] lg:h-full">
            <Img
              alt="Model wearing a branded cap"
              label="Headwear"
              tone="dark"
              className="h-full rounded-2xl"
            />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-canvas px-5 py-2 text-sm font-semibold text-ink shadow-sm">
              {hero.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
