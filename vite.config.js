import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        betweenTheLines: resolve(__dirname, 'between-the-lines.html'),
        starRail: resolve(__dirname, 'star-rail.html'),
      },
    },
  },
});
