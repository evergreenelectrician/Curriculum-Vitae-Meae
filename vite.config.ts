import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base keeps assets working on any GitHub Pages URL (user, project or custom domain).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
