<template>
  <div v-if="!isAuthed" class="alert alert-info py-3">
    <i class="bi bi-info-circle me-2"></i>
    <router-link :to="{ name: 'login', query: { next: route.fullPath } }" class="fw-bold">Войдите</router-link>,
    чтобы оставить отзыв о ресторане.
  </div>

  <form v-else class="border-bottom pb-4 mb-4" @submit.prevent="submit">
    <h5 class="mb-2">Оставить отзыв</h5>

    <div class="d-flex align-items-center gap-1 mb-3" @mouseleave="hover = 0">
      <span class="me-2 meta-text small">Ваша оценка:</span>
      <button
        v-for="n in 5"
        :key="n"
        type="button"
        class="btn btn-sm p-0 border-0 bg-transparent fs-4"
        :class="(hover || rating) >= n ? 'text-warning' : 'text-secondary'"
        :aria-label="`${n} звёзд`"
        @mouseenter="hover = n"
        @click="rating = n"
      >
        ★
      </button>
    </div>

    <div class="mb-3">
      <textarea
        v-model="comment"
        class="form-control"
        rows="3"
        placeholder="Расскажите о вашем визите…"
      ></textarea>
    </div>

    <button type="submit" class="btn btn-gold" :disabled="submitting">
      <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
      Опубликовать отзыв
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { reviewsApi } from '@/api'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  restaurant: { type: Object, required: true },
})

const emit = defineEmits(['submitted'])

const route = useRoute()
const { isAuthed } = useAuth()
const { push } = useToast()

const rating = ref(0)
const hover = ref(0)
const comment = ref('')
const submitting = ref(false)

async function submit() {
  if (!rating.value) {
    push('Выберите оценку от 1 до 5 звёзд', 'warning')
    return
  }

  const value = rating.value
  submitting.value = true
  try {
    await reviewsApi.create({
      restaurant_id: props.restaurant.id,
      booking_id: 0,
      rating: value,
      comment: comment.value.trim() || null,
    })
    push('Спасибо! Ваш отзыв опубликован', 'success')
    rating.value = 0
    hover.value = 0
    comment.value = ''
    emit('submitted', value)
  } catch (e) {
    push(e.message || 'Не удалось отправить отзыв', 'danger')
  } finally {
    submitting.value = false
  }
}
</script>
