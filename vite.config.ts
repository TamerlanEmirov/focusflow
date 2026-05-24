import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 🔥 Yeni plugin
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 🔥 Tailwind-i bura əlavə edirik
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})