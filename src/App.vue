<script setup lang="ts">
import { ref } from 'vue'

const mageType = ref('fire')
const navItems = [
  { name: 'Button', path: '/button' },
  { name: 'Card', path: '/card' },
  { name: 'Checkbox', path: '/checkbox' },
  { name: 'Flex Helper', path: '/flex-helper' },
  { name: 'Headings', path: '/headings' },
  { name: 'Input', path: '/input' },
  { name: 'Labels', path: '/labels' },
  { name: 'Links', path: '/links' },
  { name: 'Pill', path: '/pill' },
  { name: 'Radio', path: '/radio' },
  { name: 'Toast', path: '/toast' },
  { name: 'Toggle', path: '/toggle' },
  { name: 'Tooltip', path: '/tooltip' },
]
</script>

<template>
  <div class="storybook-layout">
    <aside class="sidebar">
      <div class="nav-title">
        <img src="/src/assets/mage-ui-fixed.png" alt="mageUI logo" class="nav-logo" />
      </div>
      <div class="mage-type-select">
        <label for="mageType">Mage Type:</label>
        <select id="mageType" v-model="mageType">
          <option value="fire">Celestial</option>
          <option value="void">Void</option>
          <option value="shadow">Shadow</option>
          <option value="fire">Fire</option>
          <option value="ice">Ice</option>
          <option value="arcane">Arcane</option>
          <option value="glass cannon">Glass Cannon</option>
        </select>
      </div>
      <h2>Atoms:</h2>
      <nav>
        <ul>
          <li v-for="item in navItems" :key="item.path">
            <router-link :to="item.path" active-class="active">{{ item.name }}</router-link>
          </li>
        </ul>
      </nav>
    </aside>
    <main class="main-view">
      <router-view />
    </main>
  </div>
</template>

<style scoped lang="scss">
.storybook-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}
// ...existing code...
// ...existing code...
.sidebar {
  width: 280px;
  height: 100vh;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%);
  border-right: 1px solid #e2e8f0;
  box-shadow: 4px 0 24px 0 rgba(0, 0, 0, 0.06);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  overflow-y: auto;
  overflow-x: hidden;

  .nav-title {
    text-align: center;
    width: 100%;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #e2e8f0;

    .nav-logo {
      max-width: 120px;
      width: 100%;
      height: auto;
      display: block;
      margin: 0 auto;
      filter: drop-shadow(0 2px 8px rgba(66, 185, 131, 0.15));
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(1.02);
      }
    }
  }

  h2 {
    margin: 1.5rem 0 0.75rem 0;
    font-size: 0.875rem;
    color: #475569;
    letter-spacing: 0.05em;
    font-weight: 600;
    text-transform: uppercase;
    text-align: left;
    opacity: 0.8;
  }

  .mage-type-select {
    margin-bottom: 1rem;
    text-align: left;
    width: 100%;

    label {
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
      color: #475569;
      font-weight: 500;
      display: block;
    }

    select {
      font-size: 0.875rem;
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #334155;
      width: 100%;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease;

      &:focus {
        border-color: #42b983;
        box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
        outline: none;
      }

      &:hover {
        border-color: #94a3b8;
      }
    }
  }

  nav {
    width: 100%;
    flex: 1;

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;

      li {
        width: 100%;

        .active {
          font-weight: 600;
          color: #42b983;
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border: 1px solid #bbf7d0;
          border-radius: 8px;
          padding: 0.75rem 1rem;
          box-shadow: 0 2px 8px rgba(66, 185, 131, 0.15);
        }
      }

      a {
        display: block;
        color: #64748b;
        text-decoration: none;
        font-size: 0.875rem;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        transition: all 0.2s ease;
        font-weight: 500;
        position: relative;

        &:hover {
          color: #42b983;
          background: #f8fafc;
          transform: translateX(2px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        &:active {
          transform: translateX(0);
        }
      }
    }
  }
}
.main-view {
  flex: 1;
  height: 100vh;
  overflow-y: auto;
  padding: 2rem;
}
</style>
