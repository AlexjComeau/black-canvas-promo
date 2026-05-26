import { useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Categories from './components/Categories'
import FeatureBanner from './components/FeatureBanner'
import ProductGrid from './components/ProductGrid'
import Newsletter from './components/Newsletter'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const addToCart = () => setCartCount((count) => count + 1)

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopBar />
      <Navbar cartCount={cartCount} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Categories />
        <FeatureBanner />
        <ProductGrid
          onAddToCart={addToCart}
          query={searchQuery}
          onClearSearch={() => setSearchQuery('')}
        />
        <Newsletter />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
