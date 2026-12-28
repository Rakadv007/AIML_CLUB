import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this repo at https://rakadv007.github.io/AIML_CLUB/,
  // so every built file path has to start with the repo name.
  base: '/AIML_CLUB/',
  // The minifier rounds the vw font sizes, which shifts text by a fraction of a pixel
  build: { cssMinify: false },
  plugins: [react()],
})
