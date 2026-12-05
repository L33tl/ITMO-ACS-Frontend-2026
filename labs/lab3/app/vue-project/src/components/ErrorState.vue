<template>
  <div class="empty-state">
    <div class="empty-icon"><i class="bi bi-cloud-slash"></i></div>
    <h5 class="mt-3">Что-то пошло не так</h5>
    <p class="mb-0">{{ message }}</p>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: 'Не удалось загрузить данные' },
})
</script>
