<template>
  <div class="introduction-container">
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Welcome to <span class="highlight">mageUI</span></h1>
        <p class="hero-subtitle">Vue.js UI library with 8 unique themes</p>
        <div class="hero-features">
          <div class="feature-item">
            <div class="feature-text">
              <strong>8 Unique Themes</strong>
              <br />
              From Celestial to Glass Cannon
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-text">
              <strong>Vue 3 + TypeScript</strong>
              <br />
              Modern, type-safe development
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-text">
              <strong>CSS Custom Properties</strong>
              <br />
              Dynamic theming system
            </div>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="demo-card">
          <div class="demo-header">
            <span class="demo-pill">mageUI</span>
            <span class="demo-pill demo-pill--secondary">v1.0</span>
          </div>
          <div class="demo-content">
            <h3>Interactive Demo</h3>
            <p>Try changing themes using the dropdown in the sidebar!</p>
            <div class="demo-buttons">
              <button class="demo-btn demo-btn--primary">Primary Button</button>
              <button class="demo-btn demo-btn--secondary">Secondary</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="section">
      <h2>Themes</h2>
      <div class="theme-grid">
        <div class="theme-card" v-for="theme in themes" :key="theme">
          <div class="theme-preview" :style="{ '--preview-theme': theme }">
            <div class="theme-sample">
              <div class="sample-button"></div>
              <div class="sample-text"></div>
            </div>
          </div>
          <h4>{{ theme }}</h4>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>Installation</h2>
      <div class="code-section">
        <pre><code>npm install vue@^3.0.0 typescript sass</code></pre>
      </div>

      <div class="code-section">
        <pre><code>// main.ts
import './assets/styles/mage-ui.scss'</code></pre>
      </div>

      <div class="code-section">
        <pre><code>// Apply theme
document.documentElement.setAttribute('data-theme', 'fire')</code></pre>
      </div>
    </section>

    <section class="section">
      <h2>Components</h2>
      <div class="usage-examples">
        <div class="usage-example">
          <h4>Button</h4>
          <pre><code>&lt;Button&gt;Click me&lt;/Button&gt;</code></pre>
          <button class="demo-btn demo-btn--primary">Click me</button>
        </div>

        <div class="usage-example">
          <h4>Card</h4>
          <pre><code>&lt;Card&gt;
  &lt;h3&gt;Title&lt;/h3&gt;
  &lt;p&gt;Content&lt;/p&gt;
&lt;/Card&gt;</code></pre>
          <div class="demo-card demo-card--small">
            <h3>Title</h3>
            <p>Content</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section cta-section">
      <h2>Try It Out</h2>
      <div class="cta-buttons">
        <router-link to="/playground" class="cta-btn cta-btn--primary"> Playground </router-link>
        <router-link to="/button" class="cta-btn cta-btn--secondary"> Components </router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Component for mageUI introduction and documentation
const themes = ['Celestial', 'Void', 'Shadow', 'Fire', 'Ice', 'Arcane', 'Glass Cannon']
</script>

<style scoped lang="scss">
.introduction-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;

  .hero-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    margin-bottom: 4rem;
    padding: 3rem 2rem;
    background: linear-gradient(
      135deg,
      var(--bg-color-light) 0%,
      var(--bg-color) 50%,
      var(--bg-color-light) 100%
    );
    border-radius: var(--border-radius-lg);
    border: 1px solid var(--border-color);

    .hero-content {
      .hero-title {
        font-size: 3rem;
        font-weight: 700;
        margin-bottom: 1rem;
        color: var(--font-color-primary);

        .highlight {
          color: var(--primary-color);
          position: relative;

          &::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            border-radius: 2px;
          }
        }
      }

      .hero-subtitle {
        font-size: 1.25rem;
        color: var(--font-color-secondary);
        margin-bottom: 2rem;
        line-height: 1.6;
      }

      .hero-features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;

        .feature-item {
          padding: 1rem;
          background: var(--bg-color);
          border-radius: var(--border-radius-md);
          border: 1px solid var(--border-color);
          text-align: center;

          .feature-text {
            strong {
              color: var(--font-color-primary);
              display: block;
              margin-bottom: 0.25rem;
            }

            color: var(--font-color-secondary);
            font-size: 0.875rem;
          }
        }
      }
    }

    .hero-visual {
      .demo-card {
        background: var(--bg-color);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-lg);
        padding: 2rem;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

        .demo-header {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;

          .demo-pill {
            padding: 0.25rem 0.75rem;
            background: var(--primary-color);
            color: var(--bg-color);
            border-radius: 1rem;
            font-size: 0.75rem;
            font-weight: 600;
          }

          .demo-pill--secondary {
            background: var(--secondary-color);
          }
        }

        .demo-content {
          h3 {
            color: var(--font-color-primary);
            margin-bottom: 0.5rem;
          }

          p {
            color: var(--font-color-secondary);
            margin-bottom: 1.5rem;
          }

          .demo-buttons {
            display: flex;
            gap: 1rem;

            .demo-btn {
              padding: 0.75rem 1.5rem;
              border: none;
              border-radius: var(--border-radius-md);
              font-weight: 600;
              cursor: pointer;
              transition: all 0.2s ease;

              &--primary {
                background: var(--primary-color);
                color: var(--bg-color);

                &:hover {
                  transform: translateY(-1px);
                  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }
              }

              &--secondary {
                background: var(--secondary-color);
                color: var(--bg-color);

                &:hover {
                  transform: translateY(-1px);
                  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }
              }
            }
          }
        }
      }
    }
  }

  .section {
    margin-bottom: 4rem;
    padding: 2rem;
    background: var(--bg-color);
    border-radius: var(--border-radius-lg);
    border: 1px solid var(--border-color);

    h2 {
      color: var(--font-color-primary);
      font-size: 2rem;
      margin-bottom: 1.5rem;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 60px;
        height: 3px;
        background: var(--primary-color);
        border-radius: 2px;
      }
    }

    p {
      color: var(--font-color-secondary);
      line-height: 1.7;
      margin-bottom: 2rem;
      font-size: 1.1rem;
    }

    .theme-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;

      .theme-card {
        background: var(--bg-color-light);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-md);
        padding: 1.5rem;
        text-align: center;
        transition: all 0.2s ease;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }

        .theme-preview {
          height: 80px;
          border-radius: var(--border-radius-sm);
          margin-bottom: 1rem;
          position: relative;
          overflow: hidden;

          .theme-sample {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);

            .sample-button {
              width: 40px;
              height: 20px;
              background: var(--primary-color);
              border-radius: 10px;
              margin-bottom: 8px;
            }

            .sample-text {
              width: 60px;
              height: 4px;
              background: var(--font-color-primary);
              border-radius: 2px;
            }
          }
        }

        h4 {
          color: var(--font-color-primary);
          margin-bottom: 0.5rem;
        }

        p {
          color: var(--font-color-secondary);
          font-size: 0.9rem;
          margin: 0;
        }
      }
    }

    .code-section {
      margin-bottom: 2rem;

      h3 {
        color: var(--font-color-primary);
        margin-bottom: 1rem;
        font-size: 1.25rem;
      }

      pre {
        background: var(--bg-color-light);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-md);
        padding: 1.5rem;
        overflow-x: auto;

        code {
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
          font-size: 0.9rem;
          color: var(--font-color-primary);
          line-height: 1.5;
        }
      }
    }

    .theme-structure {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 2rem;

      .structure-item {
        h4 {
          color: var(--font-color-primary);
          margin-bottom: 1rem;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;

          li {
            color: var(--font-color-secondary);
            margin-bottom: 0.5rem;
            font-size: 0.9rem;

            code {
              background: var(--bg-color-light);
              padding: 0.125rem 0.375rem;
              border-radius: 3px;
              font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
              font-size: 0.8rem;
              color: var(--primary-color);
              border: 1px solid var(--border-color);
            }
          }
        }
      }
    }

    .usage-examples {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 2rem;

      .usage-example {
        background: var(--bg-color-light);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-md);
        padding: 1.5rem;

        h4 {
          color: var(--font-color-primary);
          margin-bottom: 1rem;
        }

        pre {
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-sm);
          padding: 1rem;
          margin-bottom: 1rem;
          overflow-x: auto;

          code {
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 0.85rem;
            color: var(--font-color-primary);
            line-height: 1.4;
          }
        }

        .demo-btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: var(--border-radius-sm);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;

          &--primary {
            background: var(--primary-color);
            color: var(--bg-color);
          }

          &--secondary {
            background: var(--secondary-color);
            color: var(--bg-color);
          }

          &--large {
            padding: 0.75rem 1.5rem;
            font-size: 1.1rem;
          }
        }

        .demo-card {
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-md);
          padding: 1rem;

          &--small {
            max-width: 200px;
          }

          h3 {
            color: var(--font-color-primary);
            margin-bottom: 0.5rem;
            font-size: 1rem;
          }

          p {
            color: var(--font-color-secondary);
            font-size: 0.9rem;
            margin: 0;
          }
        }
      }
    }
  }

  .cta-section {
    text-align: center;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    color: var(--bg-color);
    padding: 3rem 2rem;

    h2 {
      color: var(--bg-color);
      margin-bottom: 1rem;

      &::after {
        display: none;
      }
    }

    p {
      color: color-mix(in srgb, var(--bg-color), white 80%);
      margin-bottom: 2rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;

      .cta-btn {
        display: inline-block;
        padding: 1rem 2rem;
        border-radius: var(--border-radius-md);
        font-weight: 600;
        text-decoration: none;
        transition: all 0.2s ease;
        border: 2px solid transparent;

        &--primary {
          background: var(--bg-color);
          color: var(--primary-color);
          border-color: var(--bg-color);

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
          }
        }

        &--secondary {
          background: transparent;
          color: var(--bg-color);
          border-color: var(--bg-color);

          &:hover {
            background: var(--bg-color);
            color: var(--primary-color);
            transform: translateY(-2px);
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .introduction-container {
    .hero-section {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;

      .hero-features {
        justify-items: center;
      }
    }

    .section {
      padding: 1.5rem;

      .theme-grid,
      .theme-structure,
      .usage-examples {
        grid-template-columns: 1fr;
      }
    }

    .cta-section .cta-buttons {
      flex-direction: column;
      align-items: center;
    }
  }
}
</style>
