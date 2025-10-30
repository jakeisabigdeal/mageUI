<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Radio Preview</h3>
      <div class="preview-area">
        <div class="radio-group">
          <label :class="radioClass">
            <input
              type="radio"
              name="interactive"
              :checked="selectedOption === 'option1'"
              :disabled="selectedState === 'disabled'"
              @change="selectedOption = 'option1'"
            />
            {{ radioLabel1 }}
          </label>
          <label :class="radioClass">
            <input
              type="radio"
              name="interactive"
              :checked="selectedOption === 'option2'"
              :disabled="selectedState === 'disabled'"
              @change="selectedOption = 'option2'"
            />
            {{ radioLabel2 }}
          </label>
          <label :class="radioClass">
            <input
              type="radio"
              name="interactive"
              :checked="selectedOption === 'option3'"
              :disabled="selectedState === 'disabled'"
              @change="selectedOption = 'option3'"
            />
            {{ radioLabel3 }}
          </label>
        </div>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <div class="radio-group">
          <label class="radio radio--small"
            ><input type="radio" name="size-small" checked /> Small</label
          >
          <label class="radio radio--small"><input type="radio" name="size-small" /> Small</label>
        </div>
        <div class="radio-group">
          <label class="radio"><input type="radio" name="size-default" checked /> Default</label>
          <label class="radio"><input type="radio" name="size-default" /> Default</label>
        </div>
        <div class="radio-group">
          <label class="radio radio--large"
            ><input type="radio" name="size-large" checked /> Large</label
          >
          <label class="radio radio--large"><input type="radio" name="size-large" /> Large</label>
        </div>
      </div>
    </section>

    <section class="demo-section">
      <h3>State Variations</h3>
      <div class="example">
        <div class="radio-group">
          <label class="radio"><input type="radio" name="state-normal" checked /> Normal</label>
          <label class="radio"><input type="radio" name="state-normal" /> Normal</label>
        </div>
        <div class="radio-group">
          <label class="radio radio--disabled"
            ><input type="radio" name="state-disabled" checked disabled /> Disabled</label
          >
          <label class="radio radio--disabled"
            ><input type="radio" name="state-disabled" disabled /> Disabled</label
          >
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

const selectedSize = ref('')
const selectedState = ref('')
const selectedOption = ref('option1')
const radioLabel1 = ref('Option 1')
const radioLabel2 = ref('Option 2')
const radioLabel3 = ref('Option 3')

const radioClass = computed(() => {
  const classes = ['radio']

  if (selectedSize.value) {
    classes.push(`radio--${selectedSize.value}`)
  }

  if (selectedState.value) {
    classes.push(`radio--${selectedState.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = radioClass.value
  const label1 = radioLabel1.value || 'Option 1'
  const label2 = radioLabel2.value || 'Option 2'
  const label3 = radioLabel3.value || 'Option 3'
  const disabledAttr = selectedState.value === 'disabled' ? ' disabled' : ''

  return `<label class="${classes}">\n  <input type="radio" name="group"${disabledAttr} checked />\n  ${label1}\n</label>\n<label class="${classes}">\n  <input type="radio" name="group"${disabledAttr} />\n  ${label2}\n</label>\n<label class="${classes}">\n  <input type="radio" name="group"${disabledAttr} />\n  ${label3}\n</label>`
})

const configuratorControls = computed(() => [
  {
    id: 'radioSize',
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
    id: 'radioState',
    label: 'State',
    type: 'select' as const,
    value: selectedState.value,
    options: [
      { value: '', label: 'Normal' },
      { value: 'disabled', label: 'Disabled' },
    ],
  },
  {
    id: 'radioLabel1',
    label: 'Option 1 Label',
    type: 'input' as const,
    value: radioLabel1.value,
    placeholder: 'Enter option 1 label',
  },
  {
    id: 'radioLabel2',
    label: 'Option 2 Label',
    type: 'input' as const,
    value: radioLabel2.value,
    placeholder: 'Enter option 2 label',
  },
  {
    id: 'radioLabel3',
    label: 'Option 3 Label',
    type: 'input' as const,
    value: radioLabel3.value,
    placeholder: 'Enter option 3 label',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'radioSize':
      selectedSize.value = value
      break
    case 'radioState':
      selectedState.value = value
      break
    case 'radioLabel1':
      radioLabel1.value = value
      break
    case 'radioLabel2':
      radioLabel2.value = value
      break
    case 'radioLabel3':
      radioLabel3.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/radio.scss' as *;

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

      .radio-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: flex-start;
      }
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
      align-items: flex-start;
      flex-wrap: wrap;

      .radio-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
    }
  }
}
</style>
