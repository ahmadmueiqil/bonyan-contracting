import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // `@/x` -> `<root>/src/x` (root-relative, so no Node path APIs are needed here)
    alias: { '@': '/src' },
  },
})
