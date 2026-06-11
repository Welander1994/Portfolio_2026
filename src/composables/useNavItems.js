// composables/useNavItems.js
import { useRouter } from 'vue-router'
import { computed } from 'vue'

export function useNavItems() {
  const router = useRouter()

  const navItems = computed(() =>
    router.getRoutes()
      .filter(route => route.meta?.nav)
      .sort((a, b) => a.meta.order - b.meta.order)
      .map(route => ({
        path: route.path,
        label: route.meta.label
      }))
  )

  return { navItems }
}