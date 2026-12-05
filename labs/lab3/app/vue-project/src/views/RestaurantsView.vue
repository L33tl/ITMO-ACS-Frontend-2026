<template>
  <header class="py-4 text-white" style="background:linear-gradient(135deg,#242c3b,#131720);">
    <div class="container">
      <h1 class="mb-1">Поиск ресторанов</h1>
      <p class="text-white-50 mb-0">Фильтруйте по кухне, городу и среднему чеку — бронируйте лучшие места</p>
    </div>
  </header>

  <main class="py-4">
    <div class="container">
      <div class="row g-4">
        <aside class="col-lg-3">
          <div class="card filter-card p-3 sticky-lg-top" style="top:96px;">
            <h5 class="mb-3"><i class="bi bi-funnel me-2 text-gold"></i>Фильтры</h5>

            <div class="mb-3">
              <label class="form-label" for="filterName">Название</label>
              <input
                id="filterName"
                v-model="draft.name"
                type="text"
                class="form-control"
                placeholder="Например, Pasta…"
                @keydown.enter.prevent="onApply"
              >
            </div>

            <div class="mb-3">
              <label class="form-label" for="filterCuisine">Кухня</label>
              <select id="filterCuisine" v-model="draft.cuisine_id" class="form-select">
                <option value="">Любая кухня</option>
                <option v-for="cuisine in cuisines" :key="cuisine.id" :value="String(cuisine.id)">{{ cuisine.name }}</option>
              </select>
            </div>

            <div class="mb-3">
              <label class="form-label" for="filterCity">Расположение</label>
              <select id="filterCity" v-model="draft.city" class="form-select">
                <option value="">Любой город</option>
                <option v-for="city in cities" :key="city.value" :value="city.value">{{ city.label }}</option>
              </select>
            </div>

            <div class="mb-3">
              <label class="form-label">Цена (средний чек)</label>
              <div class="input-group input-group-sm mb-2">
                <span class="input-group-text">от</span>
                <input v-model="draft.min_price" type="number" class="form-control" min="0" step="100" placeholder="0">
                <span class="input-group-text">₽</span>
              </div>
              <div class="input-group">
                <span class="input-group-text">до</span>
                <input v-model="draft.max_price" type="number" class="form-control" min="0" step="100" placeholder="10000">
                <span class="input-group-text">₽</span>
              </div>
            </div>

            <div class="mb-4">
              <label class="form-label" for="filterSort">Сортировка</label>
              <select id="filterSort" v-model="draft.sort_by" class="form-select">
                <option v-for="sort in sorts" :key="sort.value" :value="sort.value">{{ sort.label }}</option>
              </select>
            </div>

            <div class="d-grid gap-2">
              <button class="btn btn-gold" @click="onApply"><i class="bi bi-search me-1"></i>Применить</button>
              <button class="btn btn-outline-secondary" @click="onReset">Сбросить</button>
            </div>
          </div>
        </aside>

        <section class="col-lg-9">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div class="meta-text fw-semibold">{{ resultCountText }}</div>
            <small class="meta-text d-none d-md-inline">
              <i class="bi bi-info-circle me-1"></i>Нажмите на карточку, чтобы открыть ресторан
            </small>
          </div>

          <loading-state v-if="loading" message="Ищем лучшие рестораны…" />

          <error-state v-else-if="error" :message="error.message">
            <button class="btn btn-gold mt-3" @click="load">Повторить</button>
          </error-state>

          <empty-state
            v-else-if="!items.length"
            icon="bi bi-search"
            title="Ничего не найдено"
            text="Попробуйте изменить параметры фильтрации или сбросить их."
          />

          <div v-else class="row g-4 row-cols-1 row-cols-md-2 row-cols-xl-3">
            <div v-for="restaurant in items" :key="restaurant.id" class="col">
              <restaurant-card :restaurant="restaurant" />
            </div>
          </div>

          <div class="mt-4">
            <app-pagination
              :total="total"
              :page="filters.page"
              :page-size="pageSize"
              @update:page="setPage"
            />
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { catalogApi } from '@/api'
import { CUISINES, CITIES, SORTS, PAGE_SIZE } from '@/constants'
import { plural } from '@/utils/format'
import { useRestaurantFilters } from '@/composables/useRestaurantFilters'
import RestaurantCard from '@/components/RestaurantCard.vue'
import AppPagination from '@/components/AppPagination.vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import EmptyState from '@/components/EmptyState.vue'

const { filters, queryParams, apply, reset, setPage } = useRestaurantFilters()

const cuisines = CUISINES
const cities = CITIES
const sorts = SORTS
const pageSize = PAGE_SIZE

const draft = reactive({
  name: filters.name,
  city: filters.city,
  cuisine_id: filters.cuisine_id,
  min_price: filters.min_price,
  max_price: filters.max_price,
  sort_by: filters.sort_by,
})

const items = ref([])
const total = ref(0)
const loading = ref(false)
const error = ref(null)

const resultCountText = computed(() => {
  if (loading.value) return ''
  return `Найдено: ${total.value} ${plural(total.value, 'ресторан', 'ресторана', 'ресторанов')}`
})

async function load() {
  loading.value = true
  error.value = null
  try {
    const data = await catalogApi.listRestaurants(queryParams.value)
    items.value = data.items || []
    total.value = data.total || 0
  } catch (e) {
    error.value = e
    items.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

function onApply() {
  apply({ ...draft })
}

function onReset() {
  Object.assign(draft, {
    name: '',
    city: '',
    cuisine_id: '',
    min_price: '',
    max_price: '',
    sort_by: '',
  })
  reset()
}

watch(queryParams, load, { immediate: true })
</script>
