<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Link Preview</h3>
      <div class="preview-area">
        <a :class="linkClass" :href="linkHref">{{ linkText }}</a>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Size Variations</h3>
      <div class="example">
        <a class="link link--small" href="#">Small Link</a>
        <a class="link" href="#">Default Link</a>
        <a class="link link--large" href="#">Large Link</a>
      </div>
    </section>

    <section class="demo-section">
      <h3>Color Variations</h3>
      <div class="example">
        <a class="link" href="#">Primary</a>
        <a class="link link--secondary" href="#">Secondary</a>
        <a class="link link--success" href="#">Success</a>
        <a class="link link--warning" href="#">Warning</a>
        <a class="link link--error" href="#">Error</a>
      </div>
    </section>

    <section class="demo-section">
      <h3>Style Variations</h3>
      <div class="example">
        <a class="link" href="#">Default (hover underline)</a>
        <a class="link link--underline" href="#">Always underlined</a>
        <a class="link link--no-underline" href="#">Never underlined</a>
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
const linkText = ref('Primary Link')
const linkHref = ref('#')

const linkClass = computed(() => {
  const classes = ['link']

  if (selectedSize.value) {
    classes.push(`link--${selectedSize.value}`)
  }

  if (selectedColor.value) {
    classes.push(`link--${selectedColor.value}`)
  }

  if (selectedStyle.value) {
    classes.push(`link--${selectedStyle.value}`)
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const classes = linkClass.value
  const text = linkText.value || 'Primary Link'
  const href = linkHref.value || '#'

  return `<a class="${classes}" href="${href}">${text}</a>`
})

const configuratorControls = computed(() => [
  {
    id: 'linkSize',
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
    id: 'linkColor',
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
    id: 'linkStyle',
    label: 'Style',
    type: 'select' as const,
    value: selectedStyle.value,
    options: [
      { value: '', label: 'Default (hover underline)' },
      { value: 'underline', label: 'Always underlined' },
      { value: 'no-underline', label: 'Never underlined' },
    ],
  },
  {
    id: 'linkText',
    label: 'Link Text',
    type: 'input' as const,
    value: linkText.value,
    placeholder: 'Enter link text',
  },
  {
    id: 'linkHref',
    label: 'Link URL',
    type: 'input' as const,
    value: linkHref.value,
    placeholder: 'Enter link URL',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'linkSize':
      selectedSize.value = value
      break
    case 'linkColor':
      selectedColor.value = value
      break
    case 'linkStyle':
      selectedStyle.value = value
      break
    case 'linkText':
      linkText.value = value
      break
    case 'linkHref':
      linkHref.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/links.scss' as *;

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
