import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        // Separate long-lived vendor code so it stays cached when the site's own code changes
        manualChunks: {
          react: ['react', 'react-dom'],
          vendor: ['lenis', 'lucide-react'],
        },
      },
    },
  },
})
