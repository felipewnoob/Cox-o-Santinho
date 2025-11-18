import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/auth': 'http://localhost:3333',
      '/materials': 'http://localhost:3333',
      '/movements': 'http://localhost:3333',
      '/dashboard': 'http://localhost:3333'
    }
  }
})
