<template>
  <RouterLink v-bind="$attrs" :to="to" class="nav-link">

    {{ label }}
  </RouterLink>
</template>

<script setup>
defineProps(['to', 'label'])
</script>


<style lang="scss" scoped>



.nav-link {
  margin: 0.5rem 1rem;
  color: var(--Overlay1);
  text-decoration: none;
  transition: background-color 0.3s ease;
  
  &:hover {
    color: var(--Mauve);
  }
}

</style>