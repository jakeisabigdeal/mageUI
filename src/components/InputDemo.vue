<template>
  <div class="demo-container">
    <input
      :class="inputClass"
      :placeholder="placeholderText"
      :disabled="selectedState === 'disabled'"
    />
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
const isFullWidth = ref(false)
const placeholderText = ref('Type here...')

const inputClass = computed(() => {
  const classes = ['input']

  if (selectedSize.value) {
    classes.push(`input--${selectedSize.value}`)
  }

  if (selectedState.value) {
    classes.push(`input--${selectedState.value}`)
  }

  if (isFullWidth.value) {
    classes.push('input--full-width')
  }

  return classes.join(' ')
})

const htmlContent = computed(() => {
  const attrs = []
  const classes = inputClass.value

  if (classes !== 'input') {
    attrs.push(`class="${classes}"`)
  } else {
    attrs.push('class="input"')
  }

  if (placeholderText.value !== 'Type here...') {
    attrs.push(`placeholder="${placeholderText.value}"`)
  } else {
    attrs.push('placeholder="Type here..."')
  }

  if (selectedState.value === 'disabled') {
    attrs.push('disabled')
  }

  return `<input ${attrs.join(' ')} />`
})

const configuratorControls = computed(() => [
  {
    id: 'inputSize',
    label: 'Input Size',
    type: 'select' as const,
    value: selectedSize.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'small', label: 'Small' },
      { value: 'large', label: 'Large' },
    ],
  },
  {
    id: 'inputState',
    label: 'Input State',
    type: 'select' as const,
    value: selectedState.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'error', label: 'Error' },
      { value: 'success', label: 'Success' },
      { value: 'disabled', label: 'Disabled' },
    ],
  },
  {
    id: 'isFullWidth',
    label: 'Full Width',
    type: 'select' as const,
    value: isFullWidth.value ? 'true' : 'false',
    options: [
      { value: 'false', label: 'No' },
      { value: 'true', label: 'Yes' },
    ],
  },
  {
    id: 'placeholderText',
    label: 'Placeholder Text',
    type: 'input' as const,
    value: placeholderText.value,
    placeholder: 'Enter placeholder text',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'inputSize':
      selectedSize.value = value
      break
    case 'inputState':
      selectedState.value = value
      break
    case 'isFullWidth':
      isFullWidth.value = value === 'true'
      break
    case 'placeholderText':
      placeholderText.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/input.scss' as *;
.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
}
</style>
