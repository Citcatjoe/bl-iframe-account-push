import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // Chemins relatifs pour le déploiement
  root: '.',
  publicDir: 'public',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  },
  css: {
    preprocessorOptions: {
      scss: {
        charset: false
      }
    }
  }
})