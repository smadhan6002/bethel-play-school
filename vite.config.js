import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  // Ensure all routes work on browser refresh (SPA fallback)
  preview: {
    port: 3000,
  },
})
