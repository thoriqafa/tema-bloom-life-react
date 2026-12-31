import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' agar hasil build (dist) bisa dibuka dari file statis / subfolder mana pun
export default defineConfig({
  base: './',
  plugins: [react()],
})
