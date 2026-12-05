<template>
  <div class="spinner-wrap">
    <div class="text-center">
      <div class="spinner-border text-warning" role="status"></div>
      <div class="mt-3 meta-text">{{ message }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: 'Загрузка…' },
})
</script>
