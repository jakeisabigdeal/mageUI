<template>
  <div class="drawer">
    <div class="configurator">
      <h3>Configurator</h3>
      <div class="configurator-content">
        <div v-for="control in controls" :key="control.id" class="control-group">
          <label :for="control.id">{{ control.label }}:</label>
          <select
            v-if="control.type === 'select'"
            :id="control.id"
            :value="control.value"
            @input="$emit('update:control', control.id, ($event.target as HTMLSelectElement).value)"
          >
            <option v-for="option in control.options" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
          <input
            v-else-if="control.type === 'input'"
            :id="control.id"
            :value="control.value"
            :placeholder="control.placeholder"
            @input="$emit('update:control', control.id, ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>
    </div>

    <div class="html-preview">
      <h3>
        HTML
        <button @click="$emit('copy')" class="copy-btn">Copy</button>
      </h3>
      <pre><code>{{ htmlContent }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ControlOption {
  value: string
  label: string
}

interface Control {
  id: string
  label: string
  type: 'select' | 'input'
  value: string
  options?: ControlOption[]
  placeholder?: string
}

interface Props {
  controls: Control[]
  htmlContent: string
}

defineProps<Props>()

defineEmits<{
  'update:control': [id: string, value: string]
  copy: []
}>()
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 400px;
  border-left: 1px solid var(--border-color);
  background: var(--bg-color-light);
  font-size: 0.95em;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.configurator,
.html-preview {
  flex: 1;
  display: flex;
  flex-direction: column;
  h3 {
    padding: 0.5rem 1rem;
    background: var(--bg-color);
    margin: 0;
    font-size: 1em;
    font-weight: bold;
    color: var(--font-color-primary);
  }
}

.configurator {
  border-bottom: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;

  .configurator-content {
    flex: 1;
    overflow-y: auto;
    padding: 0.75rem 1rem;
    margin-bottom: 0.5rem;

    .control-group {
      margin-bottom: 0.75rem;
      &:last-child {
        margin-bottom: 0;
      }

      label {
        display: block;
        margin-bottom: 0.25rem;
        font-weight: 500;
        color: var(--font-color-primary);
        text-align: left;
        width: 100%;
      }

      select,
      input {
        width: 100%;
        padding: 0.25rem 0.5rem;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-sm);
        background: var(--bg-color);
        color: var(--font-color-primary);
        &:focus {
          border-color: var(--primary-color);
          outline: none;
        }
      }
    }
  }
}

.html-preview {
  pre {
    flex: 1;
    margin: 0;
    padding: 1rem;
    background: var(--bg-color);
    overflow-y: auto;
    code {
      font-family: monospace;
      font-size: 0.9em;
      color: var(--font-color-primary);
    }
  }

  .copy-btn {
    float: right;
    padding: 0.25rem 0.5rem;
    font-size: 0.8em;
    border: 1px solid var(--border-color);
    background: var(--bg-color-light);
    border-radius: var(--border-radius-sm);
    cursor: pointer;
    color: var(--font-color-primary);
    transition: var(--transition-fast);
    &:hover {
      background: var(--primary-color);
      color: var(--bg-color);
      border-color: var(--primary-color);
    }
  }
}
</style>
