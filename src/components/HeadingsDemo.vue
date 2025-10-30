<template>
  <div class="demo-container">
    <div class="headings-display">
      <h1 :style="{ color: headingColor }">{{ headingText.h1 }}</h1>

      <h3 :style="{ color: headingColor }">{{ headingText.h3 }}</h3>
      <h4 :style="{ color: headingColor }">{{ headingText.h4 }}</h4>
      <h5 :style="{ color: headingColor }">{{ headingText.h5 }}</h5>
      <h6 :style="{ color: headingColor }">{{ headingText.h6 }}</h6>
    </div>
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

const selectedColor = ref('#333333')
const customText = ref('Heading')

const headingColor = computed(() => selectedColor.value)

const headingText = computed(() => {
  const text = customText.value || 'Heading'
  return {
    h1: `H1: ${text}`,
    h2: `H2: ${text}`,
    h3: `H3: ${text}`,
    h4: `H4: ${text}`,
    h5: `H5: ${text}`,
    h6: `H6: ${text}`,
  }
})

const htmlContent = computed(() => {
  const colorStyle =
    selectedColor.value !== '#333333' ? ` style="color: ${selectedColor.value}"` : ''
  const text = customText.value || 'Heading'
  return `<h1${colorStyle}>H1: ${text}</h1>
<!-- Removed h2 demo title -->
<h3${colorStyle}>H3: ${text}</h3>
<h4${colorStyle}>H4: ${text}</h4>
<h5${colorStyle}>H5: ${text}</h5>
<h6${colorStyle}>H6: ${text}</h6>`
})

const configuratorControls = computed(() => [
  {
    id: 'headingColor',
    label: 'Heading Color',
    type: 'select' as const,
    value: selectedColor.value,
    options: [
      { value: '#333333', label: 'Default' },
      { value: '#42b983', label: 'Primary' },
      { value: '#35495e', label: 'Secondary' },
      { value: '#ff6b6b', label: 'Accent' },
    ],
  },
  {
    id: 'headingText',
    label: 'Heading Text',
    type: 'input' as const,
    value: customText.value,
    placeholder: 'Enter heading text',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'headingColor':
      selectedColor.value = value
      break
    case 'headingText':
      customText.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/headings.scss' as *;

.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
  .headings-display {
    margin-bottom: 2rem;
    padding: 2rem;
    background: var(--bg-color-light);
    border-radius: var(--border-radius-lg);
    border: 1px solid var(--border-color);
  }
}
</style>
