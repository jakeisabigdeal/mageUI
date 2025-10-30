# mageUI Design System

mageUI is a comprehensive Vue 3 + TypeScript design system built with SCSS. It provides a full set of atomic UI components, design tokens, themes, and utilities for building modern, consistent interfaces.

## Features

- Atomic design system: buttons, cards, inputs, labels, pills, toasts, toggles, tooltips, and more
- Multiple built-in themes (Fire, Void, Shadow, Ice, Arcane, Celestial, Glass Cannon)
- SCSS variables, mixins, and utility classes
- Theme switching and design tokens for color, spacing, typography, and more
- Strict best practices: **all styling must use mageUI components, variables, and mixins**

## Quick Start

```sh
npm install
npm run dev
```

Visit `http://localhost:5173/` to view the component demos and theme selector.

## Project Structure

```
src/mage/
├── atoms/         # Individual UI component styles (button, card, input, etc.)
├── sub-atomic/    # Design tokens, mixins, variables, and theme bundles
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── theme-bundles/
│   └── themes/
```

## Using mageUI Components

Use mageUI classes directly in your Vue templates:

```vue
<template>
  <button class="button">Click me</button>
  <div class="card">
    <h3 class="heading">Card Title</h3>
    <p>Card content</p>
  </div>
</template>

<style scoped lang="scss">
@import '@/mage/sub-atomic/theme-bundles/fire.scss'; // or any theme
</style>
```

### Available Components

| Component   | Class             | Description             |
| ----------- | ----------------- | ----------------------- |
| Button      | `.button`         | Primary action button   |
| Card        | `.card`           | Content container       |
| Input       | `.input`          | Text input field        |
| Checkbox    | `.checkbox`       | Checkbox input          |
| Radio       | `.radio`          | Radio button input      |
| Toggle      | `.toggle`         | Switch/toggle component |
| Toast       | `.toast`          | Notification message    |
| Tooltip     | `.tooltip`        | Hover information       |
| Pill        | `.pill`           | Status/tag indicator    |
| Links       | `.link`           | Styled anchor tags      |
| Labels      | `.label`          | Form labels             |
| Headings    | `h1, h2, h3, ...` | Typography hierarchy    |
| Image       | `.image`          | Responsive images       |
| Flex Helper | `.flex`           | Flexbox utilities       |

### Component Variants

Most components have variants, e.g.:

```html
<button class="button">Default</button>
<button class="button button--secondary">Secondary</button>
<button class="button button--warning">Warning</button>
<button class="button button--disabled">Disabled</button>
```

## Theming

mageUI includes 7 themes: Fire (default), Void, Shadow, Ice, Arcane, Celestial, Glass Cannon. Switch themes by importing a different theme bundle in your SCSS:

```scss
@import '@/mage/sub-atomic/theme-bundles/fire.scss';
@import '@/mage/sub-atomic/theme-bundles/void.scss';
// ...etc
```

## Design Tokens & Utilities

- **Colors, spacing, typography, border radius, shadows, breakpoints, z-index, opacity, and more**
- All tokens are defined in `src/mage/sub-atomic/_variables.scss` and available as CSS variables
- Use SCSS mixins from `_mixins.scss` for transitions, flex, breakpoints, etc.

## Best Practices

**DO:**

- Use mageUI component classes in templates
- Import theme bundles for custom component styling
- Use mageUI variables for any custom values
- Follow atomic design and naming conventions

**DON'T:**

- Create custom CSS classes outside the mage folder
- Override mageUI component styles with external CSS
- Use hardcoded colors, spacing, or typography values
- Import styles from outside the mageUI system

## Development

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Resources

- **Component Demo**: Visit `/` in the dev server to see all components
- **Theme Preview**: Use the theme selector in the sidebar
- **Variables Reference**: Check `src/mage/sub-atomic/_variables.scss`
- **Mixins Reference**: Check `src/mage/sub-atomic/_mixins.scss`

## GitHub Repository

Find the source code and contribute on GitHub:

[https://github.com/your-org/mageUI](https://github.com/your-org/mageUI)

---

**Always use mageUI components, variables, and mixins for all styling and UI work.**

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
