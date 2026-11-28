import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

// The build goes into the Go package that embeds it; `npm run dev` proxies the API to a running kobo.
const api = 'http://127.0.0.1:8787';

export default defineConfig({
  plugins: [tanstackRouter({ target: 'react' }), react(), tailwindcss()],
  build: { outDir: '../api/src/controller/web/dist', emptyOutDir: true },
  server: {
    proxy: { '/api': api },
  },
});
