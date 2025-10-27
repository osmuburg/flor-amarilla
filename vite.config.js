import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/flor-amarilla/' // importa: el nombre del repo, para que gh-pages sirva rutas correctamente
})
