import { ArrowUpRight } from 'lucide-react'
import { categories, categoriesCta, categoriesTitle } from '../data/site'
import Img from './Img'

export default function Categories() {
  return (
    <section id="categories" className="container-bcp py-16 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-4xl sm:text-5xl">{categoriesTitle}</h2>
        <a href="#shop" className="btn-outline shrink-0">
          {categoriesCta}
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {categories.map((c) => (
          <a
            key={c.name}
            href={c.href}
            className="group relative block overflow-hidden rounded-2xl"
          >
            <Img
              alt={`${c.name} category`}
              label={c.name}
              tone={c.tone}
              icon={c.icon}
              className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="flex items-center justify-between gap-2 rounded-xl bg-canvas/95 px-4 py-3 backdrop-blur">
                <div>
                  <p className="font-display text-lg uppercase leading-none">{c.name}</p>
                  <p className="mt-1 text-xs text-ink/55">{c.descriptor}</p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
