import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages alt-repo barindirma icin base yolu.
// <username>/acusite reposu varsayilmistir.
export default defineConfig({
  plugins: [react()],
  base: '/acusite/',
  build: { outDir: 'dist', sourcemap: false },
})
