<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Button Preview</h3>
      <button :class="buttonClass" :disabled="selectedType === 'disabled'">{{ buttonText }}</button>
    </div>

    <!-- Button States -->
    <section class="demo-section">
      <h3>Button States</h3>
      <div class="example">
        <h4>Primary</h4>
        <button class="button">Primary Button</button>
      </div>
      <div class="example">
        <h4>Secondary</h4>
        <button class="button button--secondary">Secondary Button</button>
      </div>
      <div class="example">
        <h4>Warning</h4>
        <button class="button button--warning">Warning Button</button>
      </div>
      <div class="example">
        <h4>Disabled</h4>
        <button class="button button--disabled" disabled>Disabled Button</button>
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

const selectedType = ref('primary')
const buttonText = ref('Button')

const buttonClass = computed(() => {
  return selectedType.value === 'primary' ? 'button' : `button button--${selectedType.value}`
})

const htmlContent = computed(() => {
  const disabledAttr = selectedType.value === 'disabled' ? ' disabled' : ''
  return `<button class="${buttonClass.value}"${disabledAttr}>${buttonText.value}</button>`
})

const configuratorControls = computed(() => [
  {
    id: 'buttonType',
    label: 'Button Type',
    type: 'select' as const,
    value: selectedType.value,
    options: [
      { value: 'primary', label: 'Primary' },
      { value: 'secondary', label: 'Secondary' },
      { value: 'warning', label: 'Warning' },
      { value: 'disabled', label: 'Disabled' },
    ],
  },
  {
    id: 'buttonText',
    label: 'Button Text',
    type: 'input' as const,
    value: buttonText.value,
    placeholder: 'Enter button text',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'buttonType':
      selectedType.value = value
      break
    case 'buttonText':
      buttonText.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/button.scss' as *;
.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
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
    margin-bottom: 2rem;
    h4 {
      margin-bottom: 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      color: var(--font-color-tertiary);
    }
  }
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
  button {
    font-size: 1.1em;
    margin-top: 0.5rem;
  }
}
</style>
