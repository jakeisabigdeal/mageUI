<template>
  <div class="sign-in-form">
    <h2>Sign In</h2>
    <form @submit.prevent="handleSignIn">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="email"
          class="input"
          type="email"
          placeholder="Enter your email"
        />
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          class="input"
          type="password"
          placeholder="Enter your password"
        />
      </div>
      <button type="submit" class="button">Sign In</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const handleSignIn = () => {
  console.log('Signing in with:', email.value, password.value)
  alert(`Signing in with email: ${email.value}`)
}
</script>

<style scoped lang="scss">
@use '@/mage/sub-atomic/_variables.scss' as *;
@use '@/mage/atoms/input.scss' as *;
@use '@/mage/atoms/button.scss' as *;

.sign-in-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  background: var(--bg-color-light);
}

.form-group {
  margin-bottom: 1rem;
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }
}
</style>
