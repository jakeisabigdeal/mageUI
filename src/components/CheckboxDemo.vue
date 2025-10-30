<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Checkbox Preview</h3>
      <div class="preview-area">
        <label :class="checkboxClass">
          <input type="checkbox" :checked="isChecked" :disabled="selectedState === 'disabled'" />
          {{ checkboxLabel }}
        </label>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <label class="checkbox checkbox--small"><input type="checkbox" checked /> Small</label>
        <label class="checkbox"><input type="checkbox" checked /> Default</label>
        <label class="checkbox checkbox--large"><input type="checkbox" checked /> Large</label>
      </div>
    </section>

    <section class="demo-section">
      <h3>State Variations</h3>
      <div class="example">
        <label class="checkbox"><input type="checkbox" checked /> Checked</label>
        <label class="checkbox"><input type="checkbox" /> Unchecked</label>
        <label class="checkbox checkbox--disabled"
          ><input type="checkbox" checked disabled /> Disabled</label
        >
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
const selectedState = ref('')
const isChecked = ref(true)
const checkboxLabel = ref('Check me')

const checkboxClass = computed(() => {
  const classes = ['checkbox']

  if (selectedSize.value) {
    classes.push(`checkbox--${selectedSize.value}`)
  }

  if (selectedState.value) {
    classes.push(`checkbox--${selectedState.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = checkboxClass.value
  const checkedAttr = isChecked.value ? ' checked' : ''
  const disabledAttr = selectedState.value === 'disabled' ? ' disabled' : ''
  const label = checkboxLabel.value || 'Check me'

  return `<label class="${classes}">\n  <input type="checkbox"${checkedAttr}${disabledAttr} />\n  ${label}\n</label>`
})

const configuratorControls = computed(() => [
  {
    id: 'checkboxSize',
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
    id: 'checkboxState',
    label: 'State',
    type: 'select' as const,
    value: selectedState.value,
    options: [
      { value: '', label: 'Normal' },
      { value: 'disabled', label: 'Disabled' },
    ],
  },
  {
    id: 'checkboxLabel',
    label: 'Label Text',
    type: 'input' as const,
    value: checkboxLabel.value,
    placeholder: 'Enter checkbox label',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'checkboxSize':
      selectedSize.value = value
      break
    case 'checkboxState':
      selectedState.value = value
      break
    case 'checkboxLabel':
      checkboxLabel.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/checkbox.scss' as *;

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
      border-radius: var(--border-radius-md);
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
      gap: 2rem;
      align-items: center;
      flex-wrap: wrap;
    }
  }
}
</style>
