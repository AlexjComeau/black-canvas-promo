import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import {
  addToCartLabel,
  products,
  productsIntro,
  productsTitle,
  type Product,
} from '../data/site'
import Img from './Img'

type ProductGridProps = {
  onAddToCart: (product: Product) => void
  query: string
  onClearSearch: () => void
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product
  onAdd: (product: Product) => void
}) {
  const [added, setAdded] = useState(false)

  function handleAdd() {
    onAdd(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-canvas ring-1 ring-ink/5">
      <Img
        alt={product.name}
        src={product.image}
        label={product.name}
        tone={product.tone}
        icon={product.icon}
        className="aspect-square transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-tight">{product.name}</h3>
          <span className="font-display text-lg leading-none">${product.price}</span>
        </div>
        <p className="mt-2 text-sm text-ink/60">{product.description}</p>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`btn-primary mt-5 w-full ${added ? 'bg-accent text-ink hover:bg-accent' : ''}`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" /> Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" /> {addToCartLabel}
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default function ProductGrid({ onAddToCart, query, onClearSearch }: ProductGridProps) {
  const trimmed = query.trim()
  const needle = trimmed.toLowerCase()
  const filtered = needle
    ? products.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(needle))
    : products

  return (
    <section id="shop" className="bg-bone/50 py-16 sm:py-20">
      <div className="container-bcp">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="display text-4xl sm:text-5xl">{productsTitle}</h2>
            <p className="mt-3 text-ink/65">{productsIntro}</p>
          </div>
          {trimmed ? (
            <div className="flex items-center gap-3 text-sm text-ink/70">
              <span>
                {filtered.length} result{filtered.length === 1 ? '' : 's'} for{' '}
                <span className="font-semibold text-ink">{trimmed}</span>
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="font-semibold text-ink underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Clear
              </button>
            </div>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-ink/20 bg-canvas/60 py-16 text-center">
            <p className="text-lg font-semibold">
              No blanks match <span className="text-ink">{trimmed}</span>
            </p>
            <p className="mt-1 text-ink/60">
              Try another search or
              <button
                type="button"
                onClick={onClearSearch}
                className="ml-1 font-semibold text-ink underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                view all blanks
              </button>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
