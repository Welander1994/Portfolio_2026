<script setup lang="js">
import {ref} from 'vue';
import { useNavItems } from '@/composables/useNavItems';
import NavLink from '@/components/ui/NavLinks.vue';
import BurgerMenu from '@/components/ui/burgerMenu.vue';
import plusingNav from '@/components/ui/pulsingNav.vue';

const { navItems } = useNavItems(); 
const homeNavItem = [navItems.value.shift()];

const displayMenu = ref(false);

</script>

<template>
      <nav>
        <div class="logo">
          <plusingNav
            v-for="item in homeNavItem"
            class="home"
            :key="item.path"
            :to="item.path"
            :label="item.label"
            :icon="item.icon"
            @click="displayMenu = false"
        />
        
          <BurgerMenu class="burgerMenu" :open="displayMenu" @click="displayMenu = !displayMenu" />

        </div>
        <div class="links" :class="{ 'show': !displayMenu }">
        <NavLink
            v-for="(item, index) in navItems"
            :key="item.path"
            :to="item.path"
            :label="item.label"
            :icon="item.icon"
            @click="displayMenu = false"
        />
        </div>
  </nav>
</template>

<style lang="scss" scoped>

nav {
    display: flex;
    flex-direction: row;
    border-bottom: solid 1px var(--borderColor);
    color: var(--Overlay1);
    font-size: 0.9rem;
    padding: 5px 15vw;
    align-content: flex-end;
    justify-content: space-between;
    align-items: center;  


}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  width: 100%;

  .burgerMenu {
    display: none;
  }
}

.home {
  color: var(--Mauve);
  margin-right: auto;
}

.links {
  gap: 1rem;
  transition: all 0.6s ease;
  display: flex;
  justify-content: flex-end;
  width: 100%;
}

@media only screen and (max-width: 600px) {

  nav {
    flex-direction: column;
    align-items: flex-start;
    padding: 10px;
  }

  .home {
    margin-bottom: 10px;
  }

  .logo {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.5rem;

  width: 100%;

  .burgerMenu {
    display: block;
  }
}


  .links {
    position: absolute;
    top: 60px;
    left: 0vw;
    width: 100vw;
    height: calc(100% - 60px);

    background-color: var(--Base);
    justify-content: flex-start;
    flex-direction: column;
    align-items: center;

    padding: 2rem 0;
  }

  .show {
    left: -100vw
  }



}
</style>