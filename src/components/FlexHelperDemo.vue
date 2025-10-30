<template>
  <div class="demo-container">
    <!-- h2 title removed -->

    <!-- Interactive Demo -->
    <div class="interactive-demo">
      <h3>Interactive Flex Playground</h3>
      <div class="demo-flex-container" :class="containerClasses">
        <div class="demo-item" v-for="item in items" :key="item.id">{{ item.text }}</div>
      </div>
    </div>

    <!-- Direction Examples -->
    <section class="demo-section">
      <h3>Direction</h3>
      <div class="example">
        <h4>.flex-row (default)</h4>
        <div
          class="flex flex-row flex-gap-2"
          style="height: 60px; background: var(--bg-color); padding: 1rem"
        >
          <div class="item">Item 1</div>
          <div class="item">Item 2</div>
          <div class="item">Item 3</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-column</h4>
        <div
          class="flex flex-column flex-gap-2"
          style="height: 160px; background: var(--bg-color); padding: 0.5rem"
        >
          <div class="item">Item 1</div>
          <div class="item">Item 2</div>
          <div class="item">Item 3</div>
        </div>
      </div>
    </section>

    <!-- Justify Content Examples -->
    <section class="demo-section">
      <h3>Justify Content</h3>
      <div class="example">
        <h4>.flex-start</h4>
        <div
          class="flex flex-start flex-gap-2"
          style="height: 60px; background: var(--bg-color-light); padding: 1rem"
        >
          <div class="item">Start</div>
          <div class="item">Aligned</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-center</h4>
        <div class="flex flex-center" style="height: 80px; background: var(--bg-color-light)">
          <div class="item centered">Center</div>
          <div class="item centered">Aligned</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-between</h4>
        <div
          class="flex flex-between flex-gap-2"
          style="height: 60px; background: var(--bg-color-light); padding: 1rem"
        >
          <div class="item">Left</div>
          <div class="item">Right</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-around</h4>
        <div
          class="flex flex-around flex-gap-2"
          style="height: 60px; background: var(--bg-color-light); padding: 1rem"
        >
          <div class="item">A</div>
          <div class="item">B</div>
          <div class="item">C</div>
        </div>
      </div>
    </section>

    <!-- Align Items Examples -->
    <section class="demo-section">
      <h3>Align Items</h3>
      <div class="example">
        <h4>.flex-items-start</h4>
        <div
          class="flex flex-items-start flex-gap-2"
          style="height: 80px; background: var(--bg-color-accent); padding: 1rem"
        >
          <div class="item tall">Tall</div>
          <div class="item">Short</div>
          <div class="item tall">Tall</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-items-center</h4>
        <div
          class="flex flex-items-center flex-gap-2"
          style="height: 80px; background: var(--bg-color-accent); padding: 0.5rem 1rem"
        >
          <div class="item tall">Tall</div>
          <div class="item">Short</div>
          <div class="item tall">Tall</div>
        </div>
      </div>

      <div class="example">
        <h4>.flex-items-stretch</h4>
        <div
          class="flex flex-items-stretch flex-gap-2"
          style="height: 80px; background: var(--bg-color-accent); padding: 1rem"
        >
          <div class="item">Stretch</div>
          <div class="item">To Fill</div>
          <div class="item">Height</div>
        </div>
      </div>
    </section>

    <!-- Flex Properties -->
    <section class="demo-section">
      <h3>Flex Properties</h3>
      <div class="example">
        <h4>.flex-1 (equal distribution)</h4>
        <div
          class="flex flex-gap-2"
          style="height: 60px; background: var(--bg-color-secondary); padding: 1rem"
        >
          <div class="item flex-1">Flex 1</div>
          <div class="item flex-1">Flex 1</div>
          <div class="item flex-1">Flex 1</div>
        </div>
      </div>

      <div class="example">
        <h4>Mixed flex properties</h4>
        <div
          class="flex flex-gap-2"
          style="height: 60px; background: var(--bg-color-secondary); padding: 1rem"
        >
          <div class="item flex-1">Flex 1</div>
          <div class="item flex-auto">Auto</div>
          <div class="item flex-none" style="width: 80px">Fixed</div>
        </div>
      </div>
    </section>

    <!-- Gap Examples -->
    <section class="demo-section">
      <h3>Gap Utilities</h3>
      <div class="example">
        <h4>Different gap sizes</h4>
        <div class="gap-examples">
          <div
            class="flex flex-gap-1"
            style="background: var(--bg-color-tertiary); padding: 0.5rem"
          >
            <div class="item small">Gap 1</div>
            <div class="item small">Gap 1</div>
            <div class="item small">Gap 1</div>
          </div>
          <div
            class="flex flex-gap-3"
            style="background: var(--bg-color-tertiary); padding: 0.5rem"
          >
            <div class="item small">Gap 3</div>
            <div class="item small">Gap 3</div>
            <div class="item small">Gap 3</div>
          </div>
          <div
            class="flex flex-gap-5"
            style="background: var(--bg-color-tertiary); padding: 0.5rem"
          >
            <div class="item small">Gap 5</div>
            <div class="item small">Gap 5</div>
            <div class="item small">Gap 5</div>
          </div>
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

const selectedDirection = ref('')
const selectedJustify = ref('')
const selectedAlign = ref('')
const selectedGap = ref('')
const itemCount = ref(3)

const containerClasses = computed(() => {
  const classes = ['flex']

  if (selectedDirection.value) {
    classes.push(`flex-${selectedDirection.value}`)
  }

  if (selectedJustify.value) {
    classes.push(`flex-${selectedJustify.value}`)
  }

  if (selectedAlign.value) {
    classes.push(`flex-items-${selectedAlign.value}`)
  }

  if (selectedGap.value) {
    classes.push(`flex-gap-${selectedGap.value}`)
  }

  return classes.join(' ')
})

const items = computed(() => {
  const count = parseInt(itemCount.value.toString())
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    text: `Item ${i + 1}`,
  }))
})

const htmlContent = computed(() => {
  const classes = containerClasses.value
  const itemHtml = items.value.map((item) => `  <div>Item ${item.id}</div>`).join('\n')

  const classAttr = classes ? ` class="${classes}"` : ''

  return `<div${classAttr}>\n${itemHtml}\n</div>`
})

const configuratorControls = computed(() => [
  {
    id: 'direction',
    label: 'Direction',
    type: 'select' as const,
    value: selectedDirection.value,
    options: [
      { value: '', label: 'Default (row)' },
      { value: 'row', label: 'Row' },
      { value: 'row-reverse', label: 'Row Reverse' },
      { value: 'column', label: 'Column' },
      { value: 'column-reverse', label: 'Column Reverse' },
    ],
  },
  {
    id: 'justify',
    label: 'Justify Content',
    type: 'select' as const,
    value: selectedJustify.value,
    options: [
      { value: '', label: 'Default' },
      { value: 'start', label: 'Start' },
      { value: 'end', label: 'End' },
      { value: 'center', label: 'Center' },
      { value: 'between', label: 'Between' },
      { value: 'around', label: 'Around' },
      { value: 'evenly', label: 'Evenly' },
    ],
  },
  {
    id: 'align',
    label: 'Align Items',
    type: 'select' as const,
    value: selectedAlign.value,
    options: [
      { value: '', label: 'Default (stretch)' },
      { value: 'start', label: 'Start' },
      { value: 'end', label: 'End' },
      { value: 'center', label: 'Center' },
      { value: 'baseline', label: 'Baseline' },
      { value: 'stretch', label: 'Stretch' },
    ],
  },
  {
    id: 'gap',
    label: 'Gap',
    type: 'select' as const,
    value: selectedGap.value,
    options: [
      { value: '', label: 'None' },
      { value: '1', label: 'Gap 1' },
      { value: '2', label: 'Gap 2' },
      { value: '3', label: 'Gap 3' },
      { value: '4', label: 'Gap 4' },
      { value: '5', label: 'Gap 5' },
      { value: '6', label: 'Gap 6' },
    ],
  },
  {
    id: 'itemCount',
    label: 'Number of Items',
    type: 'select' as const,
    value: itemCount.value.toString(),
    options: [
      { value: '2', label: '2 Items' },
      { value: '3', label: '3 Items' },
      { value: '4', label: '4 Items' },
      { value: '5', label: '5 Items' },
    ],
  },
])

const updateControl = (id: string, value: string) => {
  switch (id) {
    case 'direction':
      selectedDirection.value = value
      break
    case 'justify':
      selectedJustify.value = value
      break
    case 'align':
      selectedAlign.value = value
      break
    case 'gap':
      selectedGap.value = value
      break
    case 'itemCount':
      itemCount.value = parseInt(value)
      break
  }
}

const copyHtml = () => {
  navigator.clipboard.writeText(htmlContent.value)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/flex-helper.scss' as *;

.demo-container {
  padding: 2rem;
  padding-right: 420px; /* 400px rail + 20px spacing */
  max-width: 1200px;
  margin: 0 auto;

  h2 {
    margin-bottom: 2rem;
    color: var(--font-color-primary);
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

  .item {
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius-sm);
    background: var(--bg-color);
    color: var(--font-color-primary);
    border-radius: var(--border-radius-sm);
    :focus {
      border-color: var(--primary-color);
      outline: none;
    }
    padding: 0.5rem 1rem;
    text-align: center;
    font-weight: 500;
    color: var(--font-color-primary);
    display: flex;
    align-items: center;
    justify-content: center;

    &.tall {
      height: 50px;
    }

    &.small {
      padding: 0.25rem 0.5rem;
      font-size: 0.9rem;
    }

    &.centered {
      min-height: 40px;
    }
  }

  .gap-examples {
    display: flex;
    flex-direction: column;
    gap: 1rem;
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

    .demo-flex-container {
      min-height: 120px;
      background: var(--bg-color);
      border: 2px dashed var(--border-color);
      border-radius: var(--border-radius-sm);
      background: var(--bg-color);
      color: var(--font-color-primary);
      border-radius: var(--border-radius-sm);
      :focus {
        border-color: var(--primary-color);
        outline: none;
      }
      padding: 1rem;
      display: flex;
      transition: all 0.3s ease;
    }

    .demo-item {
      background: var(--primary-color);
      color: var(--bg-color);
      padding: 0.5rem 1rem;
      border-radius: var(--border-radius-sm);
      background: var(--bg-color);
      color: var(--font-color-primary);
      border-radius: var(--border-radius-sm);
      :focus {
        border-color: var(--primary-color);
        outline: none;
      }
      font-weight: 500;
      color: var(--font-color-primary);
      text-align: center;
      min-width: 80px;
    }
  }

  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 400px;
    border-left: 1px solid var(--border-color);
    background: var(--bg-color-light);
    font-size: 0.95em;
    z-index: 1000;
    display: flex;
    flex-direction: column;
  }

  .configurator,
  .html-preview {
    flex: 1;
    display: flex;
    flex-direction: column;
    h3 {
      padding: 0.5rem 1rem;
      background: var(--bg-color);
      margin: 0;
      font-size: 1em;
      font-weight: bold;
      color: var(--font-color-primary);
    }
  }

  .configurator {
    border-bottom: 1px solid var(--border-color);
    display: flex;
    flex-direction: column;

    .configurator-content {
      flex: 1;
      overflow-y: auto;
      padding: 0.75rem 1rem;
      margin-bottom: 0.5rem;

      .control-group {
        margin-bottom: 0.75rem;
        &:last-child {
          margin-bottom: 0;
        }

        label {
          display: block;
          margin-bottom: 0.25rem;
          font-weight: 500;
          color: var(--font-color-primary);
          text-align: left;
          width: 100%;
        }

        select {
          width: 100%;
          padding: 0.25rem 0.5rem;
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-sm);
          background: var(--bg-color);
          color: var(--font-color-primary);
          border-radius: var(--border-radius-sm);
          :focus {
            border-color: var(--primary-color);
            outline: none;
          }
        }
      }
    }
  }

  .html-preview {
    pre {
      flex: 1;
      margin: 0;
      padding: 1rem;
      background: var(--bg-color);
      overflow-y: auto;
      code {
        font-family: monospace;
        font-size: 0.9em;
        color: var(--font-color-primary);
      }
    }

    .copy-btn {
      float: right;
      padding: 0.25rem 0.5rem;
      font-size: 0.8em;
      border: 1px solid var(--border-color);
      background: var(--bg-color-light);
      border-radius: var(--border-radius-sm);
      background: var(--bg-color);
      color: var(--font-color-primary);
      border-radius: var(--border-radius-sm);
      :focus {
        border-color: var(--primary-color);
        outline: none;
      }
      cursor: pointer;
      &:hover {
        background: var(--primary-color);
        color: var(--bg-color);
        border-color: var(--primary-color);
      }
    }
  }
}
</style>
