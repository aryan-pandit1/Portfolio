import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs support both root domains and static-host subpaths.
  base: './',
  plugins: [react(), tailwindcss()],
})
