import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    // Tudo que começa com /api vai para o servidor Node (MySQL)
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
