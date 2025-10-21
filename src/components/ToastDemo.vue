<template>
  <div class="demo-container">
    <h2>Toast Component Demo</h2>

    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Toast Preview</h3>
      <div class="preview-area">
        <div :class="toastClass" style="position: relative; bottom: auto; right: auto; margin: 0">
          {{ toastMessage }}
        </div>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Type Variations</h3>
      <div class="example">
        <div
          class="toast toast--info"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Info message
        </div>
        <div
          class="toast toast--success"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Success message
        </div>
        <div
          class="toast toast--warning"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Warning message
        </div>
        <div
          class="toast toast--error"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Error message
        </div>
      </div>
    </section>

    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <div
          class="toast toast--small"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Small toast
        </div>
        <div class="toast" style="position: relative; bottom: auto; right: auto; margin: 0">
          Default toast
        </div>
        <div
          class="toast toast--large"
          style="position: relative; bottom: auto; right: auto; margin: 0"
        >
          Large toast
        </div>
      </div>
    </section>

    <DemoConfigurator
      :controls="configuratorControls"
      :html-content="htmlContent"
      @update:control="updateControl"
      @copy="copyHtml"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import DemoConfigurator from './DemoConfigurator.vue'

const selectedType = ref('')
const selectedSize = ref('')
const toastMessage = ref('This is a toast notification.')

const toastClass = computed(() => {
  const classes = ['toast']

  if (selectedType.value) {
    classes.push(`toast--${selectedType.value}`)
  }

  if (selectedSize.value) {
    classes.push(`toast--${selectedSize.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = toastClass.value
  const message = toastMessage.value || 'This is a toast notification.'

  return `<div class="${classes}">\n  ${message}\n</div>`
})

const configuratorControls = computed(() => [
  {
    id: 'toastType',
    label: 'Type',
    type: 'select' as const,
    value: selectedType.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'info', label: 'Info' },
      { value: 'success', label: 'Success' },
      { value: 'warning', label: 'Warning' },
      { value: 'error', label: 'Error' },
    ],
  },
  {
    id: 'toastSize',
    label: 'Size',
    type: 'select' as const,
    value: selectedSize.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'small', label: 'Small' },
      { value: 'large', label: 'Large' },
    ],
  },
  {
    id: 'toastMessage',
    label: 'Message',
    type: 'input' as const,
    value: toastMessage.value,
    placeholder: 'Enter toast message',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'toastType':
      selectedType.value = value
      break
    case 'toastSize':
      selectedSize.value = value
      break
    case 'toastMessage':
      toastMessage.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@import '@/mage/sub-atomic/_variables.scss';
@import '@/mage/atoms/toast.scss';

.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
  max-width: 1200px;
  margin: 0 auto;

  h2 {
    margin-bottom: 2rem;
    color: #333;
  }

  .interactive-demo {
    margin-bottom: 3rem;
    padding: 2rem;
    background: $bg-color-light;
    border-radius: 8px;
    border: 1px solid $border-color;

    h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .preview-area {
      padding: 2rem;
      background: $bg-color;
      border-radius: $border-radius-sm;
      background: $bg-color;
      color: $text-color;
      border-radius: $border-radius-sm;
      :focus {
        border-color: $primary-color;
        outline: none;
      }
      border: 1px solid #eee;
      text-align: center;
      min-height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .demo-section {
    margin-bottom: 3rem;

    h3 {
      margin-bottom: 1.5rem;
      color: #555;
      border-bottom: 2px solid #eee;
      padding-bottom: 0.5rem;
    }

    .example {
      display: flex;
      gap: 1rem;
      align-items: center;
      flex-wrap: wrap;
    }
  }
}
</style>
