import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kashiu: resolve(__dirname, 'members/k/index.html'),
        zhangsunShaobo: resolve(__dirname, 'members/z/index.html'),
        zhangsunShaoboCharacters: resolve(__dirname, 'members/z/characters.html'),
        zhangsunShaoboWorlds: resolve(__dirname, 'members/z/worlds.html'),
        zhangsunShaoboSystem: resolve(__dirname, 'members/z/system.html'),
        zhangsunShaoboJoin: resolve(__dirname, 'members/z/join.html'),
        kouwenjun: resolve(__dirname, 'members/kw/index.html'),
        liwenhui: resolve(__dirname, 'members/l/index.html'),
      },
    },
  },
});
