import { defineConfig } from '@ldesign/launcher'
import { svelte } from '@sveltejs/vite-plugin-svelte'

/**
 * Launcher 配置文件
 * 使用 @ldesign/launcher 启动 Svelte 应用
 */
export default defineConfig({
  // 项目根目录
  root: '.',

  // 公共资源目录
  publicDir: 'public',

  // Vite 插件配置
  plugins: [
    svelte()
  ],

  // 路径别名配置
  resolve: {
    alias: [
      { find: '@ldesign/engine-core', replacement: '../../packages/engine/packages/core/src' },
      { find: '@ldesign/engine-svelte', replacement: '../../packages/engine/packages/svelte/src' },
    ],
  },

  // 构建配置
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },

  // 开发服务器配置
  server: {
    port: 5173,
    open: true,
    cors: true,
  },

  // 预览服务器配置
  preview: {
    port: 4173,
    open: true,
  },

  // 优化配置 - 排除 engine 包避免预构建
  optimizeDeps: {
    exclude: ['@ldesign/engine-core', '@ldesign/engine-svelte'],
  },

  // SSR 配置 - 强制内联 engine 包
  ssr: {
    noExternal: ['@ldesign/engine-core', '@ldesign/engine-svelte'],
  },
})

