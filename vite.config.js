import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kashiu: resolve(__dirname, 'members/kashiu/index.html'),
        zhangsunShaobo: resolve(__dirname, 'members/zhangsun-shaobo/index.html'),
        zhangsunShaoboCharacters: resolve(__dirname, 'members/zhangsun-shaobo/characters.html'),
        zhangsunShaoboWorlds: resolve(__dirname, 'members/zhangsun-shaobo/worlds.html'),
        zhangsunShaoboSystem: resolve(__dirname, 'members/zhangsun-shaobo/system.html'),
        zhangsunShaoboJoin: resolve(__dirname, 'members/zhangsun-shaobo/join.html'),
        kouwenjun: resolve(__dirname, 'members/kouwenjun/index.html'),
      },
    },
  },
});
