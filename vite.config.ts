import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset URLs relative so the build works locally,
// on any static host, and under a GitHub Pages project subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
})
