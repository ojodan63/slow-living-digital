import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: set base to "/<repo-name>/" for GitHub Pages hosting under username.github.io/repo
export default defineConfig({
  base: '/slow-living-digital/',
  plugins: [react()],
})