import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed to custom domain at root (see CNAME)
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1500,
  },
})
