<template>
  <div class="empty-state">
    <div class="empty-icon"><i :class="icon"></i></div>
    <h5 class="mt-3">{{ title }}</h5>
    <p class="mb-0">{{ text }}</p>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: 'bi bi-inbox' },
  title: { type: String, default: 'Пока ничего нет' },
  text: { type: String, default: '' },
})
</script>
