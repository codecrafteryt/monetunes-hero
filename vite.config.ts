import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Vite would base64 the small logos into the JS bundle. They are not needed
    // for first paint, so they stay as files and load next to the script.
    assetsInlineLimit: 0,
  },
})
