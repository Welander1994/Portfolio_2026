<template>
  <RouterLink :to="to" class="nav-link">

    {{ label }}
  </RouterLink>
</template>

<script setup>
defineProps(['to', 'label'])
</script>


<style lang="scss" scoped>



.nav-link {
  padding: 0.5rem 1rem;
  color: var(--frosted-blue);
  text-decoration: none;
  transition: background-color 0.3s ease;
  border: solid 1px var(--frosted-blue);
  
  &:hover {
    color: var(--frosted-blue-2);
  }
}

</style>