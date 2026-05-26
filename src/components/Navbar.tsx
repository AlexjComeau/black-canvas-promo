import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { brand, navLinks } from '../data/site'

type NavbarProps = {
  cartCount: number
  searchQuery: string
  onSearchChange: (value: string) => void
}

export default function Navbar({ cartCount, searchQuery, onSearchChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  function toggleSearch() {
    setSearchOpen((open) => {
      if (open) onSearchChange('')
      return !open
    })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/85 backdrop-blur">
      <nav className="container-bcp flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-2xl uppercase leading-none tracking-tight">
          {brand.short}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-ink/70 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={toggleSearch}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
          >
            {searchOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label={`Cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute right-0 top-0 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-ink px-1 text-[11px] font-bold leading-none text-canvas">
                {cartCount}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {searchOpen ? (
        <div className="border-t border-ink/10 bg-canvas">
          <form
            className="container-bcp flex items-center gap-3 py-3"
            onSubmit={(e) => {
              e.preventDefault()
              document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
              setSearchOpen(false)
            }}
          >
            <Search className="h-5 w-5 shrink-0 text-ink/50" aria-hidden="true" />
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full bg-transparent text-base outline-none placeholder:text-ink/40"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={toggleSearch}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="border-t border-ink/10 bg-canvas lg:hidden">
          <ul className="container-bcp flex flex-col py-2">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base font-medium text-ink/80 transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  )
}
