<template>
  <div class="demo-container">
    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Tooltip Preview</h3>
      <div class="preview-area">
        <div class="tooltip-trigger" style="position: relative">
          Hover over me
          <span class="tooltip" :style="tooltipStyle">{{ tooltipText }}</span>
        </div>
      </div>
    </div>

    <!-- Static Examples -->
    <section class="demo-section">
      <h3>Basic Tooltip</h3>
      <div class="example">
        <div class="tooltip-trigger" style="position: relative">
          Hover for tooltip
          <span class="tooltip">This is a tooltip</span>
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

const tooltipText = ref('This is a tooltip')
const selectedPosition = ref('top')

const tooltipStyle = computed(() => {
  const styles: Record<string, string> = {}

  switch (selectedPosition.value) {
    case 'top':
      styles.top = '-40px'
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break
    case 'bottom':
      styles.bottom = '-40px'
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break
    case 'left':
      styles.left = '-120px'
      styles.top = '50%'
      styles.transform = 'translateY(-50%)'
      break
    case 'right':
      styles.right = '-120px'
      styles.top = '50%'
      styles.transform = 'translateY(-50%)'
      break
  }

  return styles
})

const htmlContent = computed(() => {
  return `<div class="tooltip-trigger" style="position: relative;">
  Hover for tooltip
  <span class="tooltip" style="${Object.entries(tooltipStyle.value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('; ')}">
    ${tooltipText.value}
  </span>
</div>`
})

const configuratorControls = computed(() => [
  {
    id: 'tooltipText',
    label: 'Tooltip Text',
    type: 'input' as const,
    value: tooltipText.value,
    placeholder: 'Enter tooltip text',
  },
  {
    id: 'tooltipPosition',
    label: 'Position',
    type: 'select' as const,
    value: selectedPosition.value,
    options: [
      { value: 'top', label: 'Top' },
      { value: 'bottom', label: 'Bottom' },
      { value: 'left', label: 'Left' },
      { value: 'right', label: 'Right' },
    ],
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'tooltipText':
      tooltipText.value = value
      break
    case 'tooltipPosition':
      selectedPosition.value = value
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/tooltip.scss' as *;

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
      min-height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;

      .tooltip-trigger {
        padding: 1rem 2rem;
        background: var(--primary-color);
        color: var(--bg-color);
        border-radius: var(--border-radius-md);
        cursor: pointer;
        position: relative;
        display: inline-block;

        &:hover .tooltip {
          opacity: 0.95;
          visibility: visible;
        }

        .tooltip {
          position: absolute;
          background: var(--secondary-color);
          color: var(--font-color-inverse);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.875rem;
          font-family: var(--font-family);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.2s ease;
          white-space: nowrap;
        }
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
      padding: 2rem;
      background: var(--bg-color);
      border-radius: var(--border-radius-md);
      border: 1px solid var(--border-color);
      text-align: center;

      .tooltip-trigger {
        padding: 1rem 2rem;
        background: var(--primary-color);
        color: var(--bg-color);
        border-radius: var(--border-radius-md);
        cursor: pointer;
        position: relative;
        display: inline-block;

        &:hover .tooltip {
          opacity: 0.95;
          visibility: visible;
        }

        .tooltip {
          position: absolute;
          background: var(--secondary-color);
          color: var(--font-color-inverse);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.875rem;
          font-family: var(--font-family);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.2s ease;
          white-space: nowrap;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
        }
      }
    }
  }
}
</style>
