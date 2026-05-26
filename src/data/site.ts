import type { LucideIcon } from 'lucide-react'
import { Crown, Shirt, ShoppingBag } from 'lucide-react'

export const brand = {
  name: 'Black Canvas Promo',
  short: 'Black Canvas',
  email: 'hello@blackcanvaspromo.com',
}

export const topBarLinks: { label: string; href: string }[] = [
  { label: 'Wholesale & Teams', href: '#custom' },
  { label: 'Track Order', href: '#faq' },
  { label: 'Our Story', href: '#custom' },
]

export const navLinks: { label: string; href: string }[] = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#shop' },
  { label: 'Custom Merch', href: '#custom' },
  { label: 'Teams & Brands', href: '#reviews' },
  { label: 'Lookbook', href: '#categories' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Blanks, Branded.',
  headline: 'Premium Blanks Built For Your Brand',
  subhead:
    'Heavyweight tees, hoodies, and headwear - printed, embroidered, and shipped with your logo on the front.',
  cta: 'Start Your Order',
  badge: 'No Minimums',
}

export const marqueeItems: string[] = [
  'Premium Blanks',
  'Custom Branded',
  'Fast Turnaround',
  'Shipped Worldwide',
]

export type Category = {
  name: string
  descriptor: string
  href: string
  icon: LucideIcon
  tone: 'light' | 'dark'
}

export const categoriesTitle = 'Shop By Category'
export const categoriesCta = 'View All Products'
export const categories: Category[] = [
  { name: 'Tees', descriptor: 'Heavyweight everyday staples', href: '#shop', icon: Shirt, tone: 'light' },
  { name: 'Hoodies & Crews', descriptor: 'Built for the cold', href: '#shop', icon: Shirt, tone: 'dark' },
  { name: 'Headwear', descriptor: 'Caps, beanies, and trucker', href: '#shop', icon: Crown, tone: 'light' },
  { name: 'Accessories', descriptor: 'Totes, socks, and patches', href: '#shop', icon: ShoppingBag, tone: 'light' },
]

export const feature = {
  title: 'A Blank Worth Branding',
  blurb:
    'We start with premium, heavyweight garments - then put your artwork front and center. Great brands deserve merch that actually gets worn.',
  cta: 'Our Story',
  imageLabel: 'Branded Crewneck',
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  icon: LucideIcon
  tone: 'light' | 'dark'
  /** Drop a real photo URL here later to replace the placeholder. */
  image?: string
}

export const productsTitle = 'Featured Blanks'
export const productsIntro =
  'Studio-grade staples ready for print, embroidery, or your full custom run.'
export const addToCartLabel = 'Add To Cart'
export const products: Product[] = [
  { id: 'crew-tee', name: 'Heavyweight Crew Tee', description: '7oz combed cotton that holds its shape.', price: 28, icon: Shirt, tone: 'light' },
  { id: 'pullover-hoodie', name: 'Premium Pullover Hoodie', description: 'Brushed fleece, structured hood, built to last.', price: 58, icon: Shirt, tone: 'dark' },
  { id: 'boxy-crew', name: 'Boxy Crewneck', description: 'Relaxed fit, dense knit, drop shoulder.', price: 52, icon: Shirt, tone: 'light' },
  { id: 'trucker-cap', name: 'Structured Trucker Cap', description: 'Foam front, snapback, ready to embroider.', price: 26, icon: Crown, tone: 'light' },
  { id: 'boxy-tee', name: 'Oversized Boxy Tee', description: 'Streetwear cut on heavyweight cotton.', price: 34, icon: Shirt, tone: 'dark' },
  { id: 'canvas-tote', name: 'Canvas Tote', description: '12oz cotton, reinforced straps, big print area.', price: 24, icon: ShoppingBag, tone: 'light' },
]

export const newsletter = {
  headline: 'Get On The List',
  subtext: 'Drops, restocks, and team pricing - straight to your inbox, no noise.',
  placeholder: 'Enter your email',
  cta: 'Join Now',
}

export type Testimonial = { quote: string; name: string; role: string }
export const testimonialsTitle = 'Brands That Trust Us'
export const ratingLine = '4.9 / 5 from 12,400+ orders'
export const testimonials: Testimonial[] = [
  {
    quote:
      'Best merch we have ever ordered. The blanks feel premium and the print held up wash after wash.',
    name: 'Maya Reynolds',
    role: 'Marketing Lead, Northwind Studio',
  },
  {
    quote:
      'Turnaround was faster than promised and the embroidery was flawless. Our whole team lives in these hoodies.',
    name: 'Devon Clarke',
    role: 'Founder, Tideline Coffee',
  },
  {
    quote:
      'Black Canvas made our event merch look like a real brand drop. We sold out.',
    name: 'Priya Anand',
    role: 'Events Director, Summit Collective',
  },
]

export type Faq = { q: string; a: string }
export const faqTitle = 'Questions, Answered'
export const faqs: Faq[] = [
  {
    q: 'How fast is turnaround?',
    a: 'Most custom orders ship within 7 to 10 business days. Rush options are available at checkout.',
  },
  {
    q: 'Is there a minimum order?',
    a: 'No minimums on most blanks. Custom printing starts at just 12 pieces.',
  },
  {
    q: 'What customization do you offer?',
    a: "Screen print, DTG, and embroidery - upload your artwork or send us a brief and we'll handle the rest.",
  },
  {
    q: "What's your return policy?",
    a: 'Blank, unworn items can be returned within 30 days. Custom-branded orders are final once approved.',
  },
]

export type FooterColumn = { header: string; links: { label: string; href: string }[] }
export const footer: { tagline: string; columns: FooterColumn[]; copyright: string } = {
  tagline: 'Great Brands Get Made Here.',
  columns: [
    {
      header: 'Shop',
      links: [
        { label: 'Tees', href: '#shop' },
        { label: 'Hoodies & Crews', href: '#shop' },
        { label: 'Headwear', href: '#shop' },
        { label: 'Accessories', href: '#shop' },
      ],
    },
    {
      header: 'Custom',
      links: [
        { label: 'Teams & Brands', href: '#custom' },
        { label: 'Wholesale', href: '#custom' },
        { label: 'Printing & Embroidery', href: '#custom' },
        { label: 'Get a Quote', href: '#custom' },
      ],
    },
    {
      header: 'Company',
      links: [
        { label: 'Our Story', href: '#custom' },
        { label: 'Track Order', href: '#faq' },
        { label: 'Contact', href: '#contact' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
  ],
  copyright: '© 2026 Black Canvas Promo. All rights reserved.',
}

export const socials: { label: string; href: string }[] = [
  { label: 'Instagram', href: '#top' },
  { label: 'TikTok', href: '#top' },
  { label: 'X', href: '#top' },
  { label: 'LinkedIn', href: '#top' },
]
