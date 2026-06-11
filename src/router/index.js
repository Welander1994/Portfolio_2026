import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: { nav: true, label: 'jacob@portfolio:~$', order: 1 },
    },
    {
      path: '/About',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
         meta: { nav: true, label: 'About', order: 3 },
    },
    {
      path: '/ComponentPlayground',
      name: 'component-playground',
      component: () => import('../views/ComponentPlayground.vue'),
         meta: { nav: true, label: 'Component Playground', order: 2 },
    }
  ],
})

export default router
