<template>
  <header class="py-4 text-white" style="background:linear-gradient(135deg,#242c3b,#131720);">
    <div class="container">
      <div class="d-flex flex-wrap align-items-center gap-4">
        <span class="avatar-lg flex-shrink-0">{{ userInitials }}</span>
        <div>
          <h2 class="mb-1">{{ user?.full_name || '—' }}</h2>
          <div class="text-white-50">
            <i class="bi bi-envelope me-1"></i><span>{{ user?.email || '—' }}</span>
            <span class="mx-2">·</span>
            <i class="bi bi-telephone me-1"></i><span>{{ user?.phone || '—' }}</span>
          </div>
          <div class="mt-2">
            <span class="badge-status confirmed">{{ roleText }}</span>
            <span class="badge-status completed ms-1">{{ registeredAt }}</span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main class="py-4">
    <div class="container">
      <ul class="nav nav-tabs nav-tabs-tb mb-4" role="tablist">
        <li class="nav-item">
          <button class="nav-link" :class="{ active: activeTab === 'bookings' }" type="button" @click="activeTab = 'bookings'">
            <i class="bi bi-calendar-check me-1"></i>История бронирований
          </button>
        </li>
        <li class="nav-item">
          <button class="nav-link" :class="{ active: activeTab === 'account' }" type="button" @click="activeTab = 'account'">
            <i class="bi bi-person-gear me-1"></i>Данные аккаунта
          </button>
        </li>
      </ul>

      <div v-show="activeTab === 'bookings'">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h4 class="mb-0">Ваши бронирования</h4>
          <span class="meta-text fw-semibold">{{ bookingsSummary }}</span>
        </div>

        <loading-state v-if="loading" message="Загружаем историю бронирований…" />

        <error-state v-else-if="error" :message="error.message">
          <button class="btn btn-gold mt-3" @click="load">Повторить</button>
        </error-state>

        <empty-state
          v-else-if="!bookings.length"
          icon="bi bi-calendar-x"
          title="Бронирований пока нет"
          text="Найдите ресторан по вкусу и забронируйте столик."
        >
          <router-link to="/restaurants" class="btn btn-gold mt-3">Найти ресторан</router-link>
        </empty-state>

        <div v-else class="row g-3">
          <div v-for="booking in bookings" :key="booking.id" class="col-12">
            <div class="booking-row p-3 d-flex flex-wrap align-items-center gap-3">
              <router-link
                :to="restaurantLink(booking)"
                class="rounded-4 overflow-hidden flex-shrink-0"
                style="width:96px;height:72px;background:linear-gradient(135deg,#3a4356,#242c3b);"
              >
                <img
                  v-if="restaurantPhotoFor(booking)"
                  :src="restaurantPhotoFor(booking)"
                  :alt="restaurantName(booking)"
                  style="width:100%;height:100%;object-fit:cover;"
                >
              </router-link>

              <div class="flex-grow-1 min-w-0">
                <div class="d-flex flex-wrap align-items-center gap-2">
                  <strong>
                    <router-link :to="restaurantLink(booking)" class="text-decoration-none">
                      {{ restaurantName(booking) }}
                    </router-link>
                  </strong>
                  <span class="badge-status" :class="statusKey(booking)">{{ bookingStatusLabel(booking.status) }}</span>
                </div>
                <div class="meta-text small mt-1">
                  <i class="bi bi-calendar-event me-1"></i>{{ formatDate(booking.booking_date) }}
                  <i class="bi bi-clock ms-2 me-1"></i>{{ formatTime(booking.start_time) }} – {{ formatTime(booking.end_time) }}
                  <i class="bi bi-people ms-2 me-1"></i>{{ booking.guests_count || '—' }} гост.
                </div>
              </div>

              <div class="text-end">
                <div class="meta-text small">№ {{ booking.id }}</div>
                <div class="meta-text small">{{ formatDateTime(booking.created_at) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'account'">
        <div class="card border-0 shadow rounded-4">
          <div class="card-body p-4">
            <h5 class="section-title">Данные аккаунта</h5>
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">ФИО</label>
                <input class="form-control" :value="user?.full_name || ''" disabled>
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input class="form-control" :value="user?.email || ''" disabled>
              </div>
              <div class="col-md-6">
                <label class="form-label">Телефон</label>
                <input class="form-control" :value="user?.phone || ''" disabled>
              </div>
              <div class="col-md-6">
                <label class="form-label">Роль</label>
                <input class="form-control" :value="roleText" disabled>
              </div>
            </div>
            <p class="meta-text small mt-3 mb-0">
              <i class="bi bi-shield-lock me-1"></i>
              Данные для редактирования доступны администратору. Изменение данных аккаунта не реализовано в API backend.
            </p>
            <hr class="my-4">
            <button class="btn btn-danger btn-lg" @click="onLogout">
              <i class="bi bi-box-arrow-right me-2"></i>Выйти из аккаунта
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { bookingsApi, catalogApi } from '@/api'
import { useAuth } from '@/composables/useAuth'
import { useFormat } from '@/composables/useFormat'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import EmptyState from '@/components/EmptyState.vue'

const router = useRouter()
const { user, logout } = useAuth()
const {
  initials,
  formatDate,
  formatTime,
  formatDateTime,
  restaurantPhoto,
  bookingStatusLabel,
} = useFormat()

const bookings = ref([])
const restaurantMap = ref({})
const loading = ref(true)
const error = ref(null)
const activeTab = ref('bookings')

const userInitials = computed(() => initials(user.value ? user.value.full_name : ''))
const roleText = computed(() => (user.value && user.value.role === 'admin' ? 'Администратор' : 'Гость'))
const registeredAt = computed(() => (user.value ? formatDateTime(user.value.created_at) : '—'))
const bookingsSummary = computed(() => (loading.value ? '' : `Всего бронирований: ${bookings.value.length}`))

function restaurantName(booking) {
  const r = restaurantMap.value[booking.restaurant_id]
  return r ? r.name : `Ресторан #${booking.restaurant_id}`
}

function restaurantLink(booking) {
  const r = restaurantMap.value[booking.restaurant_id]
  return r ? `/restaurants/${r.id}` : '/restaurants'
}

function restaurantPhotoFor(booking) {
  const r = restaurantMap.value[booking.restaurant_id]
  return r ? restaurantPhoto(r) : ''
}

function statusKey(booking) {
  return String(booking.status || 'pending').toLowerCase()
}

async function load() {
  loading.value = true
  error.value = null
  try {
    const [list, catalog] = await Promise.all([
      bookingsApi.list(),
      catalogApi.listRestaurants({ limit: 100, offset: 0 }).catch(() => ({ items: [] })),
    ])
    bookings.value = Array.isArray(list) ? list : []
    const map = {}
    ;(catalog.items || []).forEach((r) => {
      map[r.id] = r
    })
    restaurantMap.value = map
  } catch (e) {
    if (e.status === 401) {
      logout()
      router.push({ name: 'login', query: { next: '/profile' } })
      return
    }
    error.value = e
  } finally {
    loading.value = false
  }
}

function onLogout() {
  logout()
  router.push('/')
}

onMounted(load)
</script>
