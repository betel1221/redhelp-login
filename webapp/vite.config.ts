import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Use relative paths for GitHub Pages
  build: {
    outDir: '../docs', // Build directly into the docs folder of the parent repo
    emptyOutDir: true,
  },
});
