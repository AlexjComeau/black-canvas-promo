# Black Canvas Promo

Front-end for **Black Canvas Promo** - a premium custom-merch and blank-apparel store. Built as a single-page marketing site with a bold black-and-white, high-contrast aesthetic.

Stack: Vite + React + TypeScript + Tailwind CSS. No backend; all interactions (cart counter, FAQ accordion, newsletter, mobile menu) run client-side.

## Local development

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

Requires Node 18+ (developed on Node 20).

## Replacing the placeholder imagery

Every image slot renders an on-brand placeholder until a real photo is supplied, so the site looks intentional out of the box and never shows a broken image.

- **Products**: edit `src/data/site.ts` and set the `image` field on any product to a real URL or imported asset. The placeholder is replaced automatically.
- **Hero / category / feature images**: the `<Img />` component (`src/components/Img.tsx`) accepts a `src` prop. Pass a URL there to swap in a photo. If the URL ever fails to load, it falls back to the placeholder.

All copy lives in `src/data/site.ts` so it can be edited without touching components.

## Project structure

```
src/
  data/site.ts        # all copy + product/category/FAQ data
  components/          # TopBar, Navbar, Hero, Marquee, Categories,
                       # FeatureBanner, ProductGrid, Newsletter,
                       # Testimonials, FAQ, Footer, Img
  App.tsx              # page composition + cart state
  main.tsx             # entry
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages. In the repo, enable **Settings -> Pages -> Source: GitHub Actions** if it is not already on. The Vite `base` is set to `./` so the build works under a project subpath, on any static host, or locally.
