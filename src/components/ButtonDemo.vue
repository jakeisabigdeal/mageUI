<template>
  <div class="demo-container">
    <button :class="buttonClass" :disabled="selectedType === 'disabled'">{{ buttonText }}</button>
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
@import '@/mage/sub-atomic/_variables.scss';
@import '@/mage/atoms/button.scss';
.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
}
</style>
