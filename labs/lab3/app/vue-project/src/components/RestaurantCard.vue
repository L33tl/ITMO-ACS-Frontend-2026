<template>
  <article class="card card-restaurant">
    <router-link :to="`/restaurants/${restaurant.id}`" class="card-img-wrap">
      <img :src="photo" :alt="restaurant.name" loading="lazy">
      <span class="status-badge" :class="statusClass">{{ statusText }}</span>
      <span class="rating-badge"><i class="bi bi-star-fill me-1"></i>{{ rating.toFixed(1) }}</span>
    </router-link>

    <div class="card-body d-flex flex-column">
      <h5 class="card-title mb-1">
        <router-link :to="`/restaurants/${restaurant.id}`" class="text-decoration-none">
          {{ restaurant.name }}
        </router-link>
      </h5>
      <div class="mb-2"><span class="cuisine-chip">{{ cuisine }}</span></div>
      <p class="card-text meta-text flex-grow-1">{{ shortDescription }}</p>

      <div class="d-flex align-items-center gap-2 mb-2">
        <i class="bi bi-geo-alt meta-text"></i>
        <span class="meta-text">{{ city }}, {{ restaurant.address }}</span>
      </div>

      <div class="d-flex justify-content-between align-items-center border-top pt-3">
        <div>
          <div class="price-text">{{ price }}</div>
          <small class="meta-text">средний чек</small>
        </div>
        <div class="text-end">
          <div class="mb-1"><star-rating :rating="restaurant.avg_rating" /></div>
          <small class="meta-text">{{ restaurant.reviews_count || 0 }} отзывов</small>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import StarRating from '@/components/StarRating.vue'
import { useFormat } from '@/composables/useFormat'

const props = defineProps({
  restaurant: { type: Object, required: true },
})

const {
  formatPrice,
  cuisineName,
  cityLabel,
  statusLabel,
  statusBadgeClass,
  restaurantPhoto,
} = useFormat()

const photo = computed(() => restaurantPhoto(props.restaurant))
const cuisine = computed(() => cuisineName(props.restaurant.cuisine_id))
const city = computed(() => cityLabel(props.restaurant.city))
const price = computed(() => formatPrice(props.restaurant.avg_price_per_person))
const statusClass = computed(() => statusBadgeClass(props.restaurant.status))
const statusText = computed(() => statusLabel(props.restaurant.status))
const rating = computed(() => Number(props.restaurant.avg_rating) || 0)
const shortDescription = computed(() => {
  const text = props.restaurant.description || ''
  return text.length > 120 ? text.slice(0, 120) + '…' : text
})
</script>
