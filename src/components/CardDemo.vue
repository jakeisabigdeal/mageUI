<template>
  <div class="demo-container">
    <div class="card">{{ cardContent }}</div>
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

const cardContent = ref('This is a card component.')

const htmlContent = computed(() => {
  return `<div class="card">${cardContent.value}</div>`
})

const configuratorControls = computed(() => [
  {
    id: 'cardContent',
    label: 'Card Content',
    type: 'input' as const,
    value: cardContent.value,
    placeholder: 'Enter card content',
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'cardContent':
      cardContent.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/card.scss' as *;
.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
}
</style>
