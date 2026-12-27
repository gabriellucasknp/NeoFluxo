import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  // Base configuravel: '/' por padrao (dev/Docker); '/NeoFluxo/' no GitHub Pages (VITE_BASE).
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // npm run dev: /api vai pro back Spring (docker compose expõe na 8081)
  server: {
    proxy: {
      '/api': {
        target: process.env.API_PROXY || 'http://localhost:8081',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
