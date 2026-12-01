import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset paths allow the same build to run under a GitHub Pages project URL.
export default defineConfig({
  plugins: [react()],
  base: './',
})
