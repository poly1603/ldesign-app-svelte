<script lang="ts">
  import { createEngineStore } from '@ldesign/engine-svelte'

  /**
   * 计数器组件
   * 展示引擎的状态管理功能
   */
  
  // 使用引擎的状态管理创建计数器 store
  const count = createEngineStore('counter', 0)

  function increment() {
    count.update(n => n + 1)
  }

  function decrement() {
    count.update(n => n - 1)
  }

  function reset() {
    count.set(0)
  }
</script>

<div class="counter">
  <div class="display">
    <span class="label">当前计数:</span>
    <span class="value">{$count}</span>
  </div>
  
  <div class="controls">
    <button on:click={decrement} class="btn btn-danger">－</button>
    <button on:click={reset} class="btn btn-secondary">重置</button>
    <button on:click={increment} class="btn btn-success">＋</button>
  </div>

  <div class="info">
    <p>✨ 使用 <code>createEngineStore</code> 进行状态管理</p>
  </div>
</div>

<style>
  .counter {
    display: flex;
    flex-direction: column;
    gap: var(--size-space-lg, 1.5rem);
  }

  .display {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--size-space-md, 1rem);
    padding: var(--size-space-xl, 2rem);
    background: var(--color-bg-layout, #f9f9f9);
    border-radius: var(--size-radius-md, 8px);
  }

  .label {
    font-size: var(--size-font-lg, 1.2rem);
    color: var(--color-text-secondary, #666);
  }

  .value {
    font-size: var(--size-font-3xl, 2.5rem);
    font-weight: bold;
    color: var(--color-primary-default, #ff3e00);
    min-width: 80px;
    text-align: center;
  }

  .controls {
    display: flex;
    gap: var(--size-space-md, 1rem);
    justify-content: center;
  }

  .btn {
    min-width: 80px;
  }

  .btn-danger {
    background-color: var(--color-danger-default, #ff4d4f);
  }

  .btn-danger:hover {
    background-color: var(--color-danger-hover, #ff7875);
  }

  .btn-success {
    background-color: var(--color-success-default, #52c41a);
  }

  .btn-success:hover {
    background-color: var(--color-success-hover, #73d13d);
  }

  .btn-secondary {
    background-color: var(--color-text-secondary, #666);
  }

  .btn-secondary:hover {
    background-color: var(--color-text-primary, #333);
  }

  .info {
    text-align: center;
    padding: var(--size-space-md, 1rem);
    background: var(--color-info-lighter, #e6f7ff);
    border-radius: var(--size-radius-md, 4px);
    border-left: 4px solid var(--color-info-default, #1890ff);
  }

  .info p {
    margin: 0;
    font-size: var(--size-font-sm, 0.9rem);
    color: var(--color-text-primary, #333);
  }

  code {
    padding: var(--size-space-xs, 2px) var(--size-space-sm, 6px);
    background: var(--color-bg-elevated, #fff);
    border-radius: var(--size-radius-sm, 3px);
    font-family: 'Courier New', monospace;
    color: var(--color-primary-default, #ff3e00);
    font-size: var(--size-font-sm, 0.85rem);
  }
</style>

