import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return
          if (id.includes('/leaflet/') || id.includes('/react-leaflet/')) return 'map'
          if (id.includes('/swiper/')) return 'carousel'
          if (id.includes('/framer-motion/')) return 'motion'
          if (id.includes('/react-dom/') || id.includes('/react-router/') || id.includes('/react/')) return 'react-vendor'
        },
      },
    },
  },
})
