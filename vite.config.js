import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    jsxImportSource: 'react'
  },
  root: 'web-src',
  build: {
    outDir: '../dist'
  },
  server: {
    port: 3000
  }
})
