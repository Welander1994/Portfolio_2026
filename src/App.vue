<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
</script>

<template>
  <AppHeader />
  <RouterView />  <!-- renders the matched route's component -->
  <AppFooter />
</template>

<style scoped>

</style>
