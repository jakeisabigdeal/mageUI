<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Toggle Preview</h3>
      <div class="preview-area">
        <div :class="toggleClass" @click="isActive = !isActive">
          <div class="toggle-knob"></div>
        </div>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <div class="toggle toggle--small"><div class="toggle-knob"></div></div>
        <div class="toggle"><div class="toggle-knob"></div></div>
        <div class="toggle toggle--large"><div class="toggle-knob"></div></div>
      </div>
    </section>

    <section class="demo-section">
      <h3>State Variations</h3>
      <div class="example">
        <div class="toggle"><div class="toggle-knob"></div></div>
        <div class="toggle active"><div class="toggle-knob"></div></div>
        <div class="toggle toggle--disabled"><div class="toggle-knob"></div></div>
        <div class="toggle active toggle--disabled"><div class="toggle-knob"></div></div>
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
const isActive = ref(false)

const toggleClass = computed(() => {
  const classes = ['toggle']

  if (isActive.value) {
    classes.push('active')
  }

  if (selectedSize.value) {
    classes.push(`toggle--${selectedSize.value}`)
  }

  if (selectedState.value) {
    classes.push(`toggle--${selectedState.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = ['toggle']
  const activeClass = isActive.value ? ' active' : ''

  if (selectedSize.value) {
    classes.push(`toggle--${selectedSize.value}`)
  }

  if (selectedState.value) {
    classes.push(`toggle--${selectedState.value}`)
  }

  const classString = classes.join(' ') + activeClass

  return `<div class="${classString}">\n  <div class="toggle-knob"></div>\n</div>`
})

const configuratorControls = computed(() => [
  {
    id: 'toggleSize',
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
    id: 'toggleState',
    label: 'State',
    type: 'select' as const,
    value: selectedState.value,
    options: [
      { value: '', label: 'Normal' },
      { value: 'disabled', label: 'Disabled' },
    ],
  },
  {
    id: 'isActive',
    label: 'Active',
    type: 'select' as const,
    value: isActive.value ? 'true' : 'false',
    options: [
      { value: 'false', label: 'No' },
      { value: 'true', label: 'Yes' },
    ],
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'toggleSize':
      selectedSize.value = value
      break
    case 'toggleState':
      selectedState.value = value
      break
    case 'isActive':
      isActive.value = value === 'true'
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/toggle.scss' as *;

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
      gap: 2rem;
      align-items: center;
      flex-wrap: wrap;
    }
  }
}
</style>
