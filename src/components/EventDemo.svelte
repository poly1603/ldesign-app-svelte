<script lang="ts">
  import { useEventListener, useEventEmitter } from '@ldesign/engine-svelte'
  import { onDestroy } from 'svelte'

  /**
   * 事件系统演示组件
   * 展示引擎的事件发布订阅功能
   */

  let messages: string[] = []
  let messageInput = ''

  // 创建事件发射器
  const emitter = useEventEmitter()

  // 监听消息事件
  const cleanup = useEventListener('message', (data: any) => {
    const timestamp = new Date().toLocaleTimeString()
    messages = [...messages, `[${timestamp}] ${data.text}`]
  })

  function sendMessage() {
    if (messageInput.trim()) {
      emitter.emit('message', { text: messageInput })
      messageInput = ''
    }
  }

  function clearMessages() {
    messages = []
  }

  // 组件销毁时清理事件监听
  onDestroy(() => {
    cleanup()
  })
</script>

<div class="event-demo">
  <div class="input-group">
    <input
      type="text"
      bind:value={messageInput}
      on:keyup={(e) => e.key === 'Enter' && sendMessage()}
      placeholder="输入消息..."
      class="input"
    />
    <button on:click={sendMessage} class="btn btn-primary">发送</button>
  </div>

  <div class="messages">
    {#if messages.length === 0}
      <p class="empty">暂无消息，试试发送一条吧！</p>
    {:else}
      {#each messages as message}
        <div class="message">{message}</div>
      {/each}
    {/if}
  </div>

  <div class="actions">
    <button on:click={clearMessages} class="btn btn-secondary">清空消息</button>
  </div>

  <div class="info">
    <p>✨ 使用 <code>useEventEmitter</code> 和 <code>useEventListener</code></p>
  </div>
</div>

<style>
  .event-demo {
    display: flex;
    flex-direction: column;
    gap: var(--size-space-lg, 1.5rem);
  }

  .input-group {
    display: flex;
    gap: var(--size-space-md, 0.5rem);
  }

  .input {
    flex: 1;
    padding: var(--size-space-sm, 0.75rem) var(--size-space-md, 1rem);
    border: 1px solid var(--color-border-default, #d9d9d9);
    border-radius: var(--size-radius-md, 4px);
    font-size: var(--size-font-base, 1rem);
    color: var(--color-text-primary, #333);
    transition: all 0.3s;
  }

  .input:focus {
    outline: none;
    border-color: var(--color-primary-default, #ff3e00);
    box-shadow: 0 0 0 2px rgba(255, 62, 0, 0.1);
  }

  .input::placeholder {
    color: var(--color-text-placeholder, #bfbfbf);
  }

  .messages {
    min-height: 200px;
    max-height: 300px;
    overflow-y: auto;
    padding: var(--size-space-lg, 1rem);
    background: var(--color-bg-layout, #f9f9f9);
    border-radius: var(--size-radius-md, 8px);
    border: 1px solid var(--color-border-light, #e8e8e8);
  }

  .empty {
    text-align: center;
    color: var(--color-text-tertiary, #999);
    padding: var(--size-space-2xl, 3rem);
  }

  .message {
    padding: var(--size-space-sm, 0.75rem);
    margin-bottom: var(--size-space-sm, 0.5rem);
    background: var(--color-bg-container, #fff);
    border-radius: var(--size-radius-md, 4px);
    border-left: 3px solid var(--color-primary-default, #ff3e00);
    font-family: monospace;
    font-size: var(--size-font-sm, 0.9rem);
    animation: slideIn 0.3s ease;
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-10px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .actions {
    display: flex;
    justify-content: center;
  }

  .btn-primary {
    min-width: 100px;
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
    background: var(--color-success-lighter, #f6ffed);
    border-radius: var(--size-radius-md, 4px);
    border-left: 4px solid var(--color-success-default, #52c41a);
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
    color: var(--color-success-default, #52c41a);
    font-size: var(--size-font-sm, 0.85rem);
  }
</style>

