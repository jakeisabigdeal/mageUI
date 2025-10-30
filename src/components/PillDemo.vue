<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Pill Preview</h3>
      <div class="preview-area">
        <span :class="pillClass">{{ pillText }}</span>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <span class="pill pill--small">Small Pill</span>
        <span class="pill">Default Pill</span>
        <span class="pill pill--large">Large Pill</span>
      </div>
    </section>

    <section class="demo-section">
      <h3>Color Variations</h3>
      <div class="example">
        <span class="pill">Primary</span>
        <span class="pill pill--secondary">Secondary</span>
        <span class="pill pill--success">Success</span>
        <span class="pill pill--warning">Warning</span>
        <span class="pill pill--error">Error</span>
      </div>
    </section>

    <section class="demo-section">
      <h3>Style Variations</h3>
      <div class="example">
        <span class="pill">Filled</span>
        <span class="pill pill--outlined">Outlined</span>
        <span class="pill pill--outlined pill--secondary">Outlined Secondary</span>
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
const selectedStyle = ref('')
const pillText = ref('Pill Label')

const pillClass = computed(() => {
  const classes = ['pill']

  if (selectedSize.value) {
    classes.push(`pill--${selectedSize.value}`)
  }

  if (selectedColor.value) {
    classes.push(`pill--${selectedColor.value}`)
  }

  if (selectedStyle.value) {
    classes.push(`pill--${selectedStyle.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = pillClass.value
  const text = pillText.value || 'Pill Label'

  return `<span class="${classes}">${text}</span>`
})

const configuratorControls = computed(() => [
  {
    id: 'pillSize',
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
    id: 'pillColor',
    label: 'Color',
    type: 'select' as const,
    value: selectedColor.value,
    options: [
      { value: '', label: 'Primary' },
      { value: 'secondary', label: 'Secondary' },
      { value: 'success', label: 'Success' },
      { value: 'warning', label: 'Warning' },
      { value: 'error', label: 'Error' },
    ],
  },
  {
    id: 'pillStyle',
    label: 'Style',
    type: 'select' as const,
    value: selectedStyle.value,
    options: [
      { value: '', label: 'Filled' },
      { value: 'outlined', label: 'Outlined' },
    ],
  },
  {
    id: 'pillText',
    label: 'Text',
    type: 'input' as const,
    value: pillText.value,
    placeholder: 'Enter pill text',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'pillSize':
      selectedSize.value = value
      break
    case 'pillColor':
      selectedColor.value = value
      break
    case 'pillStyle':
      selectedStyle.value = value
      break
    case 'pillText':
      pillText.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/pill.scss' as *;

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
      color: $text-color-light;
      border-bottom: 2px solid $border-color;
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
