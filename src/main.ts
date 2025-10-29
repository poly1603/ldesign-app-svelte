import { createEngineApp } from '@ldesign/engine-svelte'
import App from './App.svelte'

/**
 * 应用入口文件
 * 使用 @ldesign/engine-svelte 创建并启动应用
 */
createEngineApp({
  rootComponent: App,
  mountElement: '#app',
  config: {
    name: 'LDesign Svelte App',
    version: '0.1.0',
    debug: import.meta.env.DEV,
  },
}).then((engine) => {
  console.log('✅ Svelte Engine 已初始化:', engine)
}).catch((error) => {
  console.error('❌ 引擎初始化失败:', error)
})

