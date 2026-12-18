import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work at any GitHub Pages URL
// (user site, project site, or custom domain) with no edits.
export default defineConfig({ plugins: [react()], base: './' })
