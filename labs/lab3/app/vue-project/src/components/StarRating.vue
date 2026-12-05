<template>
  <span class="stars" :aria-label="`Рейтинг ${value.toFixed(1)} из 5`">
    <span>★★★★★</span>
    <span class="stars-fill" :style="{ width: percent + '%' }">★★★★★</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: { type: [Number, String], default: 0 },
})

const value = computed(() => Math.max(0, Math.min(5, Number(props.rating) || 0)))
const percent = computed(() => (value.value / 5) * 100)
</script>
