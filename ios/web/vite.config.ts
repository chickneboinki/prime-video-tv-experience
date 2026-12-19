import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { bundledArtwork } from '../../android/web/artwork-plugin';

export default defineConfig({
  root: resolve(import.meta.dirname),
  base: '/assets/',
  publicDir: resolve(import.meta.dirname, '../../public'),
  plugins: [bundledArtwork(), react(), tailwindcss()],
  resolve: { alias: { '@': resolve(import.meta.dirname, '../../src') } },
  build: {
    target: 'safari16',
    outDir: resolve(import.meta.dirname, '../build/web'),
    emptyOutDir: true,
    cssCodeSplit: false,
  },
});
