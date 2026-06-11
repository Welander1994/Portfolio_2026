<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  open: Boolean,
});
const emit = defineEmits(['click']);
</script>


<template>
<div class="container" @click="emit('click')" :class="{ 'change': props.open }">
  <div class="bar1"></div>
  <div class="bar2"></div>
  <div class="bar3"></div>
</div>
</template>

<style lang="scss" scoped>
.container {
  display: inline-block;
  cursor: pointer;
}

.bar1, .bar2, .bar3 {
  width: 25px;
  height: 1px;
  background-color: var(--Overlay1);
  margin: 6px 0;
  transition: 0.6s;
}

.change .bar1 {
  transform: translate(0, 9px) rotate(-45deg);
}

.change .bar2 {opacity: 0;}

.change .bar3 {
  transform: translate(0, -6px) rotate(45deg);
}
</style>