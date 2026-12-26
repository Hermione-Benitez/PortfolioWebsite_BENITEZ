import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: 'PortfolioWebsite_BENITEZ/wwwroot',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    watch: {
      ignored: ['**/PortfolioWebsite_BENITEZ/obj/**', '**/PortfolioWebsite_BENITEZ/bin/**', '**/dist/**'],
    },
  },
});
