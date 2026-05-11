import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true, // 👈 Permet d'exposer le front sur le réseau (équivalent à --host)
    proxy: {
      // On remplace localhost par 127.0.0.1 ou l'IP locale pour éviter des délais DNS
      '/api': { 
        target: 'http://127.0.0.1:5000', 
        changeOrigin: true 
      },
      '/uploads': { 
        target: 'http://127.0.0.1:5000', 
        changeOrigin: true 
      },
    }
  }
})
