<template>
  <RouterLink v-bind="$attrs" :to="to" class="nav-link">

{{ label }}<span>|</span>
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

span {
  animation: pulsing 1s step-end infinite;
  color: var(--Mauve);
}

@keyframes pulsing {
  0%, 100% {opacity: 1}
  50% {opacity: 0}
}

</style>