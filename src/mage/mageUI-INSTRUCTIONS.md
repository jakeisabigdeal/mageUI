# mageUI Design System Instructions

## 🎯 Overview

mageUI is a comprehensive Vue 3 + TypeScript design system built with SCSS. This document provides instructions for developers and Copilot to use the mageUI design system exclusively for styling and components.

## 🚫 Important: Use mageUI Styles Only

**DO NOT create custom CSS/SCSS styles outside of the mage folder structure.** All styling must be done through:

1. **Existing mageUI components** in `src/mage/atoms/`
2. **mageUI variables** in `src/mage/sub-atomic/_variables.scss`
3. **mageUI mixins** in `src/mage/sub-atomic/_mixins.scss`
4. **mageUI themes** in `src/mage/sub-atomic/themes/`

## 📁 Project Structure

```
src/mage/
├── atoms/                    # Individual UI components
│   ├── button.scss          # Button component styles
│   ├── card.scss            # Card component styles
│   ├── input.scss           # Input component styles
│   └── ...                  # All other components
├── sub-atomic/              # Design tokens and utilities
│   ├── _variables.scss      # Base design variables
│   ├── _mixins.scss         # SCSS mixins
│   ├── fonts.scss           # Font definitions
│   ├── reset.scss           # CSS reset
│   ├── functions.scss       # SCSS functions
│   ├── theme-bundles/       # Combined theme files
│   │   ├── fire.scss        # Fire theme bundle
│   │   ├── void.scss        # Void theme bundle
│   │   └── ...              # All theme bundles
│   └── themes/              # Individual theme overrides
│       ├── _fire.scss       # Fire theme variables
│       ├── _void.scss       # Void theme variables
│       └── ...              # All theme files
```

## 🎨 Design System Variables

### Colors

```scss
// Primary colors
$primary-color: #42b983;
$secondary-color: #35495e;
$accent-color: #ff6b6b;

// Semantic colors
$success-color: #10b981;
$warning-color: #f59e0b;
$error-color: #ef4444;
$info-color: #3b82f6;

// Text colors
$text-color: #333333;
$text-color-light: #666666;
$text-color-lighter: #999999;

// Background colors
$bg-color: #ffffff;
$bg-color-light: #f8f9fa;
$bg-color-lighter: #f1f3f4;

// Border colors
$border-color: #e0e0e0;
$border-color-light: #f0f0f0;
```

### Typography

```scss
// Font stacks
$font-stack: 'Open Sans', Arial, sans-serif;
$font-stack-mono: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;

// Font sizes
$font-size-xs: 0.75rem; // 12px
$font-size-sm: 0.875rem; // 14px
$font-size-base: 1rem; // 16px
$font-size-lg: 1.25rem; // 20px
$font-size-xl: 1.5rem; // 24px
$font-size-2xl: 2rem; // 32px
$font-size-3xl: 2.5rem; // 40px
$font-size-4xl: 3rem; // 48px

// Font weights
$font-weight-thin: 100;
$font-weight-light: 300;
$font-weight-normal: 400;
$font-weight-medium: 500;
$font-weight-semibold: 600;
$font-weight-bold: 700;
$font-weight-extrabold: 800;
$font-weight-black: 900;

// Line heights
$line-height-base: 1.5;
$line-height-tight: 1.25;
$line-height-relaxed: 1.75;

// Letter spacing
$letter-spacing-tight: -0.025em;
$letter-spacing-normal: 0;
$letter-spacing-wide: 0.025em;
```

### Spacing

```scss
// Spacing scale
$spacing-xs: 0.25rem; // 4px
$spacing-sm: 0.5rem; // 8px
$spacing-md: 1rem; // 16px
$spacing-lg: 1.5rem; // 24px
$spacing-xl: 2rem; // 32px
$spacing-xxl: 3rem; // 48px
$spacing-3xl: 4rem; // 64px
$spacing-4xl: 6rem; // 96px
$spacing-5xl: 8rem; // 128px

// Pixel-based spacing utilities
$spacing-1: 0.25rem; // 4px
$spacing-2: 0.5rem; // 8px
$spacing-3: 0.75rem; // 12px
$spacing-4: 1rem; // 16px
$spacing-5: 1.25rem; // 20px
$spacing-6: 1.5rem; // 24px
$spacing-8: 2rem; // 32px
$spacing-10: 2.5rem; // 40px
$spacing-12: 3rem; // 48px
$spacing-16: 4rem; // 64px
$spacing-20: 5rem; // 80px
$spacing-24: 6rem; // 96px
$spacing-32: 8rem; // 128px
```

### Other Design Tokens

```scss
// Border radius
$border-radius-sm: 4px;
$border-radius-md: 6px;
$border-radius-lg: 8px;
$border-radius-xl: 12px;

// Shadows
$shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.12);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
$shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.15);

// Transitions
$transition-fast: all 0.15s ease;
$transition-base: all 0.2s ease;
$transition-slow: all 0.3s ease;

// Breakpoints
$breakpoint-sm: 640px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
$breakpoint-xl: 1280px;
$breakpoint-2xl: 1536px;

// Z-index scale
$z-index-dropdown: 1000;
$z-index-sticky: 1020;
$z-index-fixed: 1030;
$z-index-modal-backdrop: 1040;
$z-index-modal: 1050;
$z-index-popover: 1060;
$z-index-tooltip: 1070;
$z-index-toast: 1080;

// Opacity values
$opacity-0: 0;
$opacity-25: 0.25;
$opacity-50: 0.5;
$opacity-75: 0.75;
$opacity-100: 1;

// Container max-widths
$container-sm: 640px;
$container-md: 768px;
$container-lg: 1024px;
$container-xl: 1280px;
$container-2xl: 1536px;

// Grid columns
$grid-cols-1: 1;
$grid-cols-2: 2;
// ... up to $grid-cols-12: 12;
```

## 🎭 Available Themes

mageUI includes 7 distinct themes, each with unique color palettes and styling:

### Fire Theme (Default)

- **Primary**: Warm orange (#ff6b35)
- **Secondary**: Deep orange (#f7931e)
- **Accent**: Bright red (#ff4757)
- **Background**: Warm cream (#fff8f3)

### Void Theme

- Dark, mysterious theme with deep purples and blacks

### Shadow Theme

- Subtle grays and muted tones

### Ice Theme

- Cool blues and icy whites

### Arcane Theme

- Magical purples and mystical colors

### Celestial Theme

- Starry blues and cosmic colors

### Glass Cannon Theme

- Fragile, crystalline appearance

## 🧩 Using mageUI Components

### Importing Components in Vue Files

```vue
<template>
  <!-- Use mageUI classes directly -->
  <button class="button">Click me</button>
  <div class="card">
    <h3 class="heading">Card Title</h3>
    <p>Card content</p>
  </div>
</template>

<style scoped lang="scss">
// Import from mageUI theme bundles
@import '@/mage/sub-atomic/theme-bundles/fire.scss';

// Your component-specific styles (if needed)
.my-component {
  margin: $spacing-md;
}
</style>
```

### Available Components

| Component   | Class                    | Description             |
| ----------- | ------------------------ | ----------------------- |
| Button      | `.button`                | Primary action button   |
| Card        | `.card`                  | Content container       |
| Input       | `.input`                 | Text input field        |
| Checkbox    | `.checkbox`              | Checkbox input          |
| Radio       | `.radio`                 | Radio button input      |
| Toggle      | `.toggle`                | Switch/toggle component |
| Toast       | `.toast`                 | Notification message    |
| Tooltip     | `.tooltip`               | Hover information       |
| Pill        | `.pill`                  | Status/tag indicator    |
| Links       | `.link`                  | Styled anchor tags      |
| Labels      | `.label`                 | Form labels             |
| Headings    | `h1, h2, h3, h4, h5, h6` | Typography hierarchy    |
| Image       | `.image`                 | Responsive images       |
| Flex Helper | `.flex`                  | Flexbox utilities       |

### Component Variants

Most components have variants. For example:

```html
<!-- Button variants -->
<button class="button">Default</button>
<button class="button button--secondary">Secondary</button>
<button class="button button--warning">Warning</button>
<button class="button button--disabled">Disabled</button>

<!-- Input states -->
<input class="input" placeholder="Normal" />
<input class="input input--error" placeholder="Error" />
<input class="input input--success" placeholder="Success" />
```

## 🛠️ SCSS Mixins

mageUI provides useful SCSS mixins in `_mixins.scss`:

```scss
// Transition mixin
@include transition($transition-base);

// Responsive breakpoints
@include respond-to(sm) {
  /* mobile styles */
}
@include respond-to(md) {
  /* tablet styles */
}
@include respond-to(lg) {
  /* desktop styles */
}

// Flexbox utilities
@include flex-center;
@include flex-between;
@include flex-column;
```

## 📝 Best Practices

### ✅ DO:

- Use mageUI component classes directly in templates
- Import theme bundles for custom component styling
- Use mageUI variables for any custom values
- Follow the established naming conventions
- Use semantic color variables (`$success-color`, `$error-color`, etc.)

### ❌ DON'T:

- Create custom CSS classes outside the mage folder
- Override mageUI component styles with external CSS
- Use hardcoded colors, spacing, or typography values
- Import styles from outside the mageUI system
- Create new components without following the atomic design pattern

### Theme Switching

To switch themes, change the theme bundle import:

```scss
// For fire theme (warm)
@import '@/mage/sub-atomic/theme-bundles/fire.scss';

// For ice theme (cool)
@import '@/mage/sub-atomic/theme-bundles/ice.scss';

// For void theme (dark)
@import '@/mage/sub-atomic/theme-bundles/void.scss';
```

## 🔧 Development Workflow

1. **Check existing components** in `src/mage/atoms/` first
2. **Use mageUI variables** for any custom styling needs
3. **Import theme bundles** when creating new components
4. **Follow atomic design** principles for new components
5. **Test across all themes** when adding new styles

## 📚 Resources

- **Component Demo**: Visit `/` in the dev server to see all components
- **Theme Preview**: Use the theme selector in the sidebar
- **Variables Reference**: Check `src/mage/sub-atomic/_variables.scss`
- **Mixins Reference**: Check `src/mage/sub-atomic/_mixins.scss`

## 🚀 Getting Started

1. Start the development server: `npm run dev`
2. Navigate to the component demos in the sidebar
3. Use the theme selector to preview different themes
4. Reference this document when building new features

---

**Remember**: mageUI is a complete design system. Always prefer using existing components and variables over creating custom styles. This ensures consistency, maintainability, and adherence to the established design language.</content>
<parameter name="filePath">/Users/jakeanderson/mageUI/mageUI-INSTRUCTIONS.md
