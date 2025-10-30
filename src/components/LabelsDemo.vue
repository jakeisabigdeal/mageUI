<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Label Preview</h3>
      <div class="preview-area">
        <span :class="labelClass">{{ labelText }}</span>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <span class="label label--small">Small Label</span>
        <span class="label">Default Label</span>
        <span class="label label--large">Large Label</span>
      </div>
    </section>

    <section class="demo-section">
      <h3>Color Variations</h3>
      <div class="example">
        <span class="label">Default</span>
        <span class="label label--primary">Primary</span>
        <span class="label label--success">Success</span>
        <span class="label label--warning">Warning</span>
        <span class="label label--error">Error</span>
        <span class="label label--info">Info</span>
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

const selectedSize = ref('')
const selectedColor = ref('')
const labelText = ref('Label Example')

const labelClass = computed(() => {
  const classes = ['label']

  if (selectedSize.value) {
    classes.push(`label--${selectedSize.value}`)
  }

  if (selectedColor.value) {
    classes.push(`label--${selectedColor.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = labelClass.value
  const text = labelText.value || 'Label Example'

  return `<span class="${classes}">${text}</span>`
})

const configuratorControls = computed(() => [
  {
    id: 'labelSize',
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
    id: 'labelColor',
    label: 'Color',
    type: 'select' as const,
    value: selectedColor.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'primary', label: 'Primary' },
      { value: 'success', label: 'Success' },
      { value: 'warning', label: 'Warning' },
      { value: 'error', label: 'Error' },
      { value: 'info', label: 'Info' },
    ],
  },
  {
    id: 'labelText',
    label: 'Label Text',
    type: 'input' as const,
    value: labelText.value,
    placeholder: 'Enter label text',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'labelSize':
      selectedSize.value = value
      break
    case 'labelColor':
      selectedColor.value = value
      break
    case 'labelText':
      labelText.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/labels.scss' as *;

.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
  max-width: 1200px;
  margin: 0 auto;

  h2 {
    margin-bottom: 2rem;
    color: var(--font-color-primary);
  }

  .interactive-demo {
    margin-bottom: 3rem;
    padding: 2rem;
    background: var(--bg-color-light);
    border-radius: var(--border-radius-lg);
    border: 1px solid var(--border-color);

    h3 {
      margin-bottom: 1rem;
      color: var(--font-color-primary);
    }

    .preview-area {
      padding: 2rem;
      background: var(--bg-color);
      border-radius: var(--border-radius-sm);
      border: 1px solid var(--border-color);
      text-align: center;
    }
  }

  .demo-section {
    margin-bottom: 3rem;

    h3 {
      margin-bottom: 1.5rem;
      color: var(--font-color-secondary);
      border-bottom: 2px solid var(--border-color);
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
