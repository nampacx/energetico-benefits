import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  // On GitHub Pages the app is served from https://<user>.github.io/energetico-benefits/.
  // Keep the root base during local dev so `npm run dev` stays at `/`.
  base: command === 'build' ? '/energetico-benefits/' : '/',
  plugins: [react()],
}))
