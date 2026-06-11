<script setup lang="js">
import { useNavItems } from '@/composables/useNavItems';
import NavLink from '@/components/ui/NavLinks.vue';

const { navItems } = useNavItems(); 
const homeNavItem = [navItems.value.shift()];
</script>

<template>
      <nav>
        <NavLink
            v-for="item in homeNavItem"
            class="home"
            :key="item.path"
            :to="item.path"
            :label="item.label"
            :icon="item.icon"
        />
        <NavLink
            v-for="(item, index) in navItems"
            :key="item.path"
            :to="item.path"
            :label="item.label"
            :icon="item.icon"
        />
  </nav>
</template>

<style lang="scss" scoped>

nav {
  display: flex;
  flex-direction: row;
  width: 100%;
}


.home {
  margin-right: auto;
}

.links {
  display: flex;
  gap: 1rem;
}
</style>