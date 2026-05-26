import { brand, feature } from '../data/site'
import Img from './Img'

export default function FeatureBanner() {
  return (
    <section id="custom" className="container-bcp py-16 sm:py-20">
      <div className="grid items-stretch gap-0 overflow-hidden rounded-3xl bg-bone lg:grid-cols-2">
        <Img
          alt="Folded branded crewneck"
          label={feature.imageLabel}
          tone="dark"
          className="aspect-[4/3] lg:aspect-auto lg:min-h-[440px]"
        />
        <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
          <p className="font-display text-xl uppercase leading-none">
            {brand.short}
            <span className="text-accent">.</span>
          </p>
          <h2 className="display text-4xl sm:text-5xl">{feature.title}</h2>
          <p className="max-w-md text-ink/65">{feature.blurb}</p>
          <div>
            <a href="#shop" className="btn-primary">
              {feature.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
