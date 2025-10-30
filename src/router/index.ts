import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../components/IntroductionView.vue') },
  { path: '/button', component: () => import('../components/ButtonDemo.vue') },
  { path: '/card', component: () => import('../components/CardDemo.vue') },
  { path: '/checkbox', component: () => import('../components/CheckboxDemo.vue') },
  { path: '/flex-helper', component: () => import('../components/FlexHelperDemo.vue') },
  { path: '/headings', component: () => import('../components/HeadingsDemo.vue') },
  { path: '/input', component: () => import('../components/InputDemo.vue') },
  { path: '/labels', component: () => import('../components/LabelsDemo.vue') },
  { path: '/links', component: () => import('../components/LinksDemo.vue') },
  { path: '/pill', component: () => import('../components/PillDemo.vue') },
  { path: '/playground', component: () => import('../components/PlaygroundDemo.vue') },
  { path: '/radio', component: () => import('../components/RadioDemo.vue') },
  { path: '/toast', component: () => import('../components/ToastDemo.vue') },
  { path: '/toggle', component: () => import('../components/ToggleDemo.vue') },
  { path: '/tooltip', component: () => import('../components/TooltipDemo.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
