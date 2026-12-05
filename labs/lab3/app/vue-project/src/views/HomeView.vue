<template>
  <header class="hero">
    <div class="container position-relative">
      <div class="row">
        <div class="col-lg-8">
          <h1>Найдите идеальный <span class="text-gold">ресторан</span> и забронируйте столик за минуту</h1>
          <p class="lead mt-3">
            Поиск по кухне, городу и среднему чеку, честные отзывы гостей
            и мгновенное подтверждение брони.
          </p>

          <form class="search-panel row g-2 mt-4" novalidate @submit.prevent="onSearch">
            <div class="col-12 col-md-5">
              <input v-model="searchName" type="text" class="form-control form-control-lg" placeholder="Название ресторана">
            </div>
            <div class="col-12 col-md-4">
              <select v-model="searchCity" class="form-select form-select-lg">
                <option value="">Любой город</option>
                <option v-for="city in cities" :key="city.value" :value="city.value">{{ city.label }}</option>
              </select>
            </div>
            <div class="col-12 col-md-3">
              <button type="submit" class="btn btn-gold btn-lg w-100">
                <i class="bi bi-search me-1"></i> Найти
              </button>
            </div>
          </form>

          <div class="d-flex flex-wrap gap-4 mt-5">
            <div><div class="stat-number">{{ totalRestaurants }}</div><div class="stat-label">ресторанов</div></div>
            <div><div class="stat-number">5</div><div class="stat-label">городов</div></div>
            <div><div class="stat-number">6</div><div class="stat-label">кухонь мира</div></div>
            <div><div class="stat-number">24/7</div><div class="stat-label">бронирование</div></div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <section class="py-5">
    <div class="container">
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <h2 class="section-title mb-0">Популярные рестораны</h2>
          <p class="meta-text mb-0">Места, которые любят наши гости</p>
        </div>
        <router-link to="/restaurants" class="fw-bold text-decoration-none">
          Все рестораны <i class="bi bi-arrow-right"></i>
        </router-link>
      </div>

      <div v-if="featured.length" class="row g-4 row-cols-1 row-cols-md-2 row-cols-xl-3">
        <div v-for="restaurant in featured" :key="restaurant.id" class="col">
          <restaurant-card :restaurant="restaurant" />
        </div>
      </div>
      <div v-else class="row g-4 row-cols-1 row-cols-md-2 row-cols-xl-3">
        <div v-for="n in 3" :key="n" class="col">
          <div class="card card-restaurant" style="min-height:360px;">
            <div class="spinner-wrap"><div class="spinner-border text-warning" role="status"></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-5 bg-white border-top border-bottom border-warning-subtle">
    <div class="container">
      <h2 class="section-title text-center">Как это работает</h2>
      <p class="text-center meta-text mb-5">Три простых шага до вашего столика</p>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="text-center p-4">
            <div class="display-4 text-gold"><i class="bi bi-search-heart"></i></div>
            <h5 class="mt-3">1. Найдите ресторан</h5>
            <p class="meta-text mb-0">Отфильтруйте по кухне, городу и среднему чеку — мы покажем только подходящие места.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="text-center p-4">
            <div class="display-4 text-gold"><i class="bi bi-calendar-check"></i></div>
            <h5 class="mt-3">2. Выберите столик</h5>
            <p class="meta-text mb-0">Укажите дату, время и число гостей. Выберите свободный столик из доступных.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="text-center p-4">
            <div class="display-4 text-gold"><i class="bi bi-cup-hot"></i></div>
            <h5 class="mt-3">3. Приходите и отдыхайте</h5>
            <p class="meta-text mb-0">Бронь подтверждена — столик ждёт вас. После визита оставьте отзыв о ресторане.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <h2 class="section-title text-center">Популярные кухни</h2>
      <p class="text-center meta-text mb-4">Выберите любимую кухню и отправляйтесь на поиски</p>
      <div class="row g-3 row-cols-2 row-cols-md-3 row-cols-lg-6">
        <div v-for="cuisine in cuisines" :key="cuisine.id" class="col">
          <router-link
            :to="{ name: 'restaurants', query: { cuisine_id: String(cuisine.id) } }"
            class="card h-100 text-center border-0 shadow-sm rounded-4 py-4 text-decoration-none"
          >
            <div class="fs-1">{{ cuisine.emoji }}</div>
            <div class="fw-bold mt-2">{{ cuisine.name }}</div>
          </router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <div class="rounded-4 p-5 text-center text-white position-relative overflow-hidden" style="background:linear-gradient(135deg,#242c3b,#131720);">
        <div class="fs-1 text-gold"><i class="bi bi-egg-fried"></i></div>
        <h2 class="mt-2">Готовы к ужину?</h2>
        <p class="mb-4">Зарегистрируйтесь, чтобы бронировать столики и следить за историей своих визитов.</p>
        <div class="d-flex justify-content-center gap-2 flex-wrap">
          <router-link to="/register" class="btn btn-gold btn-lg px-4">Создать аккаунт</router-link>
          <router-link to="/restaurants" class="btn btn-outline-light-soft btn-lg px-4">Выбрать ресторан</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { catalogApi } from '@/api'
import { CUISINES, CITIES } from '@/constants'
import RestaurantCard from '@/components/RestaurantCard.vue'

const router = useRouter()

const searchName = ref('')
const searchCity = ref('')
const featured = ref([])
const totalRestaurants = ref('—')

const cities = CITIES
const cuisineEmojis = { 1: '🍕', 2: '🍣', 3: '🥟', 4: '🌮', 5: '🥂', 6: '🍛' }
const cuisines = CUISINES.map((c) => ({ ...c, emoji: cuisineEmojis[c.id] || '🍽️' }))

function onSearch() {
  const query = {}
  if (searchName.value.trim()) query.name = searchName.value.trim()
  if (searchCity.value) query.city = searchCity.value
  router.push({ name: 'restaurants', query })
}

onMounted(async () => {
  try {
    const data = await catalogApi.listRestaurants({ limit: 3, sort_by: 'rating_desc' })
    featured.value = data.items || []
    totalRestaurants.value = data.total || featured.value.length
  } catch {
    totalRestaurants.value = '6'
  }
})
</script>
