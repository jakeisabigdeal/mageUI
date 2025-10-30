import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import '@/mage/sub-atomic/reset.scss'
import '@/mage/sub-atomic/fonts.scss'
import '@/mage/sub-atomic/_themes.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
