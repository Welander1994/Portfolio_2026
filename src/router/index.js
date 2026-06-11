import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: { nav: true, label: 'Home', order: 1 },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
         meta: { nav: true, label: 'About', order: 2 },
    },
    {
      path: '/test',
      name: 'test',
      component: () => import('../views/AboutView.vue'),
         meta: { nav: true, label: 'test', order: 3 },
    }
  ],
})

export default router
