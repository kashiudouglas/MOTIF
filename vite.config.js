import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Vite 构建配置。这是一本多页"杂志"：每个成员的专题页都是独立的 HTML，
// 所以要把它们逐个登记到 input 里，构建时才会一起产出。
export default defineConfig({
  // 用相对路径打包，GitHub Pages 放在子目录（/MOTIF/）也能正确找到资源
  base: './',
  build: {
    rollupOptions: {
      input: {
        // 首页
        main: resolve(__dirname, 'index.html'),
        // 成员专题页：目录名按姓名首字母命名（k / kw / z / l）
        kashiu: resolve(__dirname, 'members/k/index.html'), // kashiu · 字里行间
        zhangsunShaobo: resolve(__dirname, 'members/z/index.html'), // 长孙少波 · 崩坏：星穹铁道
        zhangsunShaoboCharacters: resolve(__dirname, 'members/z/characters.html'),
        zhangsunShaoboWorlds: resolve(__dirname, 'members/z/worlds.html'),
        zhangsunShaoboSystem: resolve(__dirname, 'members/z/system.html'),
        zhangsunShaoboJoin: resolve(__dirname, 'members/z/join.html'),
        kouwenjun: resolve(__dirname, 'members/kw/index.html'), // 寇文俊 · 超凡蜘蛛侠
        liwenhui: resolve(__dirname, 'members/l/index.html'), // 李文慧 · 爱好志
        lisiyuan: resolve(__dirname, 'members/ls/index.html'), // 李思远 · NBA 球队与球星
      },
    },
  },
});
