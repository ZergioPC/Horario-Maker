import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const ruta = (archivo) => fileURLToPath(new URL(archivo, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        principal: ruta('./index.html'),
        // Página estática de ayuda que se abre en una ventana nueva.
        instrucciones: ruta('./docs/importar-materias.html'),
      },
    },
  },
})
