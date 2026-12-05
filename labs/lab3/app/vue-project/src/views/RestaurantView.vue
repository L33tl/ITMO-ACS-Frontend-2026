<template>
  <main class="py-4">
    <div class="container">
      <router-link to="/restaurants" class="meta-text text-decoration-none d-inline-flex align-items-center gap-1 mb-3">
        <i class="bi bi-arrow-left"></i> К списку ресторанов
      </router-link>

      <loading-state v-if="loading" message="Загружаем ресторан…" />

      <error-state v-else-if="error" :message="error.message">
        <router-link to="/restaurants" class="btn btn-gold mt-3">К списку ресторанов</router-link>
      </error-state>

      <template v-else-if="restaurant">
        <div class="resto-banner mb-4">
          <img :src="photo" :alt="restaurant.name">
          <div class="banner-overlay">
            <div class="w-100">
              <div class="badge-list mb-2">
                <span class="status-badge position-static" :class="statusClass">{{ statusText }}</span>
                <span class="cuisine-chip">{{ cuisine }}</span>
              </div>
              <h1 class="mb-1">{{ restaurant.name }}</h1>
              <div class="d-flex flex-wrap align-items-center gap-3">
                <div>
                  <star-rating :rating="restaurant.avg_rating" />
                  <span class="text-white-50">
                    {{ rating.toFixed(1) }} · {{ restaurant.reviews_count || 0 }} отзывов
                  </span>
                </div>
                <span class="text-white-50">
                  <i class="bi bi-geo-alt me-1"></i>{{ city }}, {{ restaurant.address }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-3 mb-4">
          <div class="col-6 col-lg-3">
            <div class="info-tile d-flex align-items-center gap-3">
              <i class="bi bi-egg-fried tile-icon"></i>
              <div><div class="tile-label">Кухня</div><div class="tile-value">{{ cuisine }}</div></div>
            </div>
          </div>
          <div class="col-6 col-lg-3">
            <div class="info-tile d-flex align-items-center gap-3">
              <i class="bi bi-cash-coin tile-icon"></i>
              <div><div class="tile-label">Средний чек</div><div class="tile-value">{{ price }}</div></div>
            </div>
          </div>
          <div class="col-6 col-lg-3">
            <div class="info-tile d-flex align-items-center gap-3">
              <i class="bi bi-geo-alt tile-icon"></i>
              <div class="min-w-0"><div class="tile-label">Адрес</div><div class="tile-value">{{ restaurant.address || '—' }}</div></div>
            </div>
          </div>
          <div class="col-6 col-lg-3">
            <div class="info-tile d-flex align-items-center gap-3">
              <i class="bi bi-star tile-icon"></i>
              <div><div class="tile-label">Рейтинг</div><div class="tile-value">{{ rating.toFixed(1) }}</div></div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-4 shadow-sm p-4 mb-4">
          <h5 class="section-title">О ресторане</h5>
          <p class="mb-0">{{ restaurant.description || 'Описание уточняется' }}</p>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 bg-white rounded-4 shadow-sm p-4 mb-4">
          <div>
            <div class="fw-bold fs-5">Хотите забронировать столик?</div>
            <div class="meta-text">Выберите дату, время и свободный столик — подтверждение придёт мгновенно.</div>
          </div>
          <button class="btn btn-gold btn-lg" :disabled="!bookable" @click="openBooking">
            <i v-if="bookable" class="bi bi-calendar-plus me-2"></i>
            <i v-else class="bi bi-x-circle me-2"></i>
            {{ bookable ? 'Забронировать столик' : 'Бронирование недоступно' }}
          </button>
        </div>

        <ul class="nav nav-tabs nav-tabs-tb mt-2" role="tablist">
          <li class="nav-item">
            <button class="nav-link" :class="{ active: activeTab === 'menu' }" type="button" @click="activeTab = 'menu'">
              <i class="bi bi-journal-text me-1"></i>Меню
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link" :class="{ active: activeTab === 'photos' }" type="button" @click="activeTab = 'photos'">
              <i class="bi bi-images me-1"></i>Фото
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link" :class="{ active: activeTab === 'reviews' }" type="button" @click="activeTab = 'reviews'">
              <i class="bi bi-chat-square-text me-1"></i>Отзывы
            </button>
          </li>
        </ul>

        <div class="bg-white rounded-4 shadow-sm p-4 mb-5">
          <div v-show="activeTab === 'menu'">
            <div v-if="menu.length" class="row g-4">
              <div v-for="(column, i) in menuColumns" :key="i" class="col-lg-6">
                <template v-for="group in column" :key="group.category">
                  <h5 class="font-display mb-0 mt-1">{{ group.category }}</h5>
                  <div>
                    <div v-for="item in group.items" :key="item.id" class="menu-item">
                      <div>
                        <div class="menu-name">{{ item.name }}</div>
                        <div class="menu-category">{{ item.category }}</div>
                      </div>
                      <div class="menu-price">{{ formatPrice(item.price) }}</div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
            <empty-state v-else title="Меню скоро появится" text="Повара уже готовят для вас блюда." />
          </div>

          <div v-show="activeTab === 'photos'">
            <div class="row g-3">
              <div v-for="(variant, i) in photoVariants" :key="i" class="col-6 col-md-3">
                <div class="card border-0 overflow-hidden shadow-sm rounded-4 h-100">
                  <img
                    :src="variant"
                    :alt="`Фото ресторана ${restaurant.name} ${i + 1}`"
                    class="w-100"
                    style="aspect-ratio:1/1;object-fit:cover;"
                    loading="lazy"
                  >
                </div>
              </div>
            </div>
          </div>

          <div v-show="activeTab === 'reviews'">
            <review-form :restaurant="restaurant" @submitted="onReviewSubmitted" />

            <h5 class="mb-3">Отзывы гостей</h5>

            <loading-state v-if="reviewsLoading" message="Загружаем отзывы…" />

            <empty-state
              v-else-if="!reviews.length"
              icon="bi bi-chat-square-text"
              title="Отзывов пока нет"
              text="Станьте первым гостем, который оставит отзыв!"
            />

            <div v-else class="row g-3">
              <div v-for="review in reviews" :key="review.id" class="col-12">
                <div class="review-card d-flex gap-3">
                  <div class="review-avatar flex-shrink-0">{{ initials(author(review)) }}</div>
                  <div class="min-w-0">
                    <div class="d-flex flex-wrap align-items-center gap-2">
                      <strong>{{ author(review) }}</strong>
                      <star-rating :rating="review.rating" />
                      <span class="meta-text small">{{ formatDateTime(review.created_at) }}</span>
                    </div>
                    <p v-if="review.comment" class="mb-0 mt-2">{{ review.comment }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <booking-modal
      v-if="restaurant"
      v-model="bookingOpen"
      :restaurant="restaurant"
      @booked="onBooked"
    />
  </main>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { catalogApi, reviewsApi } from '@/api'
import { demoMenu } from '@/api/demo'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'
import StarRating from '@/components/StarRating.vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import EmptyState from '@/components/EmptyState.vue'
import ReviewForm from '@/components/ReviewForm.vue'
import BookingModal from '@/components/BookingModal.vue'

const route = useRoute()
const router = useRouter()
const { isAuthed } = useAuth()
const { push } = useToast()
const {
  formatPrice,
  formatDateTime,
  cuisineName,
  cityLabel,
  statusLabel,
  statusBadgeClass,
  restaurantPhoto,
  initials,
} = useFormat()

const restaurant = ref(null)
const loading = ref(true)
const error = ref(null)

const menu = ref([])
const reviews = ref([])
const reviewsLoading = ref(false)
const activeTab = ref('menu')
const bookingOpen = ref(false)

const id = computed(() => Number(route.params.id))

const photo = computed(() => (restaurant.value ? restaurantPhoto(restaurant.value) : ''))
const cuisine = computed(() => (restaurant.value ? cuisineName(restaurant.value.cuisine_id) : '—'))
const city = computed(() => (restaurant.value ? cityLabel(restaurant.value.city) : ''))
const price = computed(() => (restaurant.value ? formatPrice(restaurant.value.avg_price_per_person) : '—'))
const rating = computed(() => (restaurant.value ? Number(restaurant.value.avg_rating) || 0 : 0))
const statusText = computed(() => (restaurant.value ? statusLabel(restaurant.value.status) : ''))
const statusClass = computed(() => (restaurant.value ? statusBadgeClass(restaurant.value.status) : ''))
const bookable = computed(() => restaurant.value && restaurant.value.status === 'open')

const menuColumns = computed(() => {
  const groups = {}
  menu.value.forEach((item) => {
    const category = item.category || 'Основное меню'
    ;(groups[category] = groups[category] || []).push(item)
  })
  const categories = Object.keys(groups)
  const mid = Math.ceil(categories.length / 2)
  return [categories.slice(0, mid), categories.slice(mid)].map((list) =>
    list.map((category) => ({ category, items: groups[category] })),
  )
})

const photoVariants = computed(() => {
  if (!restaurant.value) return []
  const base = restaurant.value
  return [
    restaurantPhoto(base),
    restaurantPhoto({ ...base, id: base.id * 10 + 1 }),
    restaurantPhoto({ ...base, id: base.id * 10 + 2 }),
    restaurantPhoto({ ...base, id: base.id * 10 + 3 }),
  ]
})

function author(review) {
  return review.user_full_name || (review.user_id ? `Гость #${review.user_id}` : 'Гость')
}

async function loadRestaurant() {
  loading.value = true
  error.value = null
  try {
    restaurant.value = await catalogApi.getRestaurant(id.value)
  } catch (e) {
    error.value = e
    return
  } finally {
    loading.value = false
  }
  await Promise.all([loadMenu(), loadReviews()])
}

async function loadMenu() {
  try {
    const data = await catalogApi.getMenu(id.value)
    menu.value = Array.isArray(data) && data.length ? data : demoMenu(id.value)
  } catch {
    menu.value = demoMenu(id.value)
  }
}

async function loadReviews() {
  reviewsLoading.value = true
  try {
    const data = await reviewsApi.listByRestaurant(id.value)
    reviews.value = Array.isArray(data) ? data : []
  } catch {
    reviews.value = []
  } finally {
    reviewsLoading.value = false
  }
}

function openBooking() {
  if (!isAuthed.value) {
    router.push({ name: 'login', query: { next: route.fullPath } })
    return
  }
  bookingOpen.value = true
}

function onBooked() {
  push('Столик успешно забронирован', 'success')
}

function onReviewSubmitted(value) {
  if (restaurant.value) {
    const prevCount = restaurant.value.reviews_count || 0
    const prevAvg = Number(restaurant.value.avg_rating) || 0
    restaurant.value.reviews_count = prevCount + 1
    restaurant.value.avg_rating = (prevAvg * prevCount + value) / (prevCount + 1)
  }
  loadReviews()
}

watch(id, loadRestaurant, { immediate: true })
</script>
