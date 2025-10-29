<script lang="ts">
  import Counter from './components/Counter.svelte'
  import EventDemo from './components/EventDemo.svelte'
  import { setContext } from 'svelte'
  import { ENGINE_CONTEXT_KEY } from '@ldesign/engine-svelte'

  /**
   * 根组件
   * 从 props 接收 engine 实例并设置上下文
   */
  export let engine: any

  // 设置引擎上下文，供子组件使用
  setContext(ENGINE_CONTEXT_KEY, engine)
</script>

<div class="app">
  <header class="header">
    <h1>🚀 LDesign Engine</h1>
    <p class="subtitle">Svelte + @ldesign/engine 强大的应用引擎</p>
  </header>

  <main class="main">
    <section class="section">
      <h2>📊 计数器示例</h2>
      <p class="description">展示 createEngineStore 状态管理功能</p>
      <Counter />
    </section>

    <section class="section">
      <h2>📡 事件系统示例</h2>
      <p class="description">展示 useEventListener 和 useEventEmitter</p>
      <EventDemo />
    </section>
  </main>

  <footer class="footer">
    <p>⚡ Powered by <strong>@ldesign/engine</strong></p>
  </footer>
</div>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: var(--color-bg-page, #f5f7fa);
    color: var(--color-text-primary, #333);
  }

  .app {
    max-width: 1200px;
    margin: 0 auto;
    padding: var(--size-space-2xl, 2rem);
  }

  .header {
    text-align: center;
    margin-bottom: var(--size-space-2xl, 3rem);
    padding-bottom: var(--size-space-xl, 2rem);
    border-bottom: 2px solid var(--color-border-light, #e0e0e0);
  }

  .header h1 {
    font-size: var(--size-font-4xl, 2.5rem);
    color: var(--color-primary-default, #ff3e00);
    margin-bottom: var(--size-space-sm, 0.5rem);
    font-weight: 700;
  }

  .subtitle {
    font-size: var(--size-font-lg, 1.2rem);
    color: var(--color-text-secondary, #666);
  }

  .main {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--size-space-xl, 2rem);
    margin-bottom: var(--size-space-2xl, 3rem);
  }

  .section {
    padding: var(--size-space-xl, 2rem);
    background: var(--color-bg-container, #fff);
    border-radius: var(--size-radius-lg, 8px);
    box-shadow: var(--shadow-md, 0 2px 8px rgba(0, 0, 0, 0.1));
    transition: all 0.3s ease;
  }

  .section:hover {
    box-shadow: var(--shadow-lg, 0 4px 12px rgba(0, 0, 0, 0.15));
    transform: translateY(-2px);
  }

  .section h2 {
    font-size: var(--size-font-xl, 1.5rem);
    color: var(--color-text-primary, #333);
    margin-bottom: var(--size-space-sm, 0.5rem);
  }

  .description {
    color: var(--color-text-secondary, #666);
    margin-bottom: var(--size-space-lg, 1.5rem);
    font-size: var(--size-font-sm, 0.9rem);
  }

  .footer {
    text-align: center;
    padding-top: var(--size-space-xl, 2rem);
    border-top: 2px solid var(--color-border-light, #e0e0e0);
    color: var(--color-text-secondary, #999);
  }

  .footer strong {
    color: var(--color-primary-default, #ff3e00);
  }

  :global(button) {
    padding: var(--size-space-sm, 0.75rem) var(--size-space-lg, 1.5rem);
    font-size: var(--size-font-base, 1rem);
    border: none;
    border-radius: var(--size-radius-md, 4px);
    background-color: var(--color-primary-default, #ff3e00);
    color: var(--color-text-inverse, white);
    cursor: pointer;
    transition: all 0.2s ease;
    font-weight: 500;
  }

  :global(button:hover) {
    background-color: var(--color-primary-hover, #cc3100);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm, 0 2px 4px rgba(0, 0, 0, 0.1));
  }

  :global(button:active) {
    transform: translateY(0);
  }

  :global(button:disabled) {
    background-color: var(--color-primary-disabled, #ccc);
    cursor: not-allowed;
    opacity: 0.6;
  }
</style>

