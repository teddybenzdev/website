import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // 404.html is a second page so static hosts can serve it for unknown paths.
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        agents: resolve(import.meta.dirname, 'agents.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
