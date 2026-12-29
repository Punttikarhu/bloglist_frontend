import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/bloglist_frontend/',
  plugins: [react()],
  test: {
    environment: 'jsdom'
  }
})
