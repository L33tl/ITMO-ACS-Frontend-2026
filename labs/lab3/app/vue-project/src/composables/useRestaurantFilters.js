import { reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PAGE_SIZE } from '@/constants'

const DEFAULTS = {
  name: '',
  city: '',
  cuisine_id: '',
  min_price: '',
  max_price: '',
  sort_by: '',
  page: 1,
}

function readFromRoute(route) {
  return {
    name: route.query.name || '',
    city: route.query.city || '',
    cuisine_id: route.query.cuisine_id || '',
    min_price: route.query.min_price || '',
    max_price: route.query.max_price || '',
    sort_by: route.query.sort_by || '',
    page: Math.max(1, parseInt(route.query.page, 10) || 1),
  }
}

export function useRestaurantFilters() {
  const route = useRoute()
  const router = useRouter()

  const filters = reactive({ ...DEFAULTS, ...readFromRoute(route) })

  const queryParams = computed(() => {
    const params = {
      limit: PAGE_SIZE,
      offset: (filters.page - 1) * PAGE_SIZE,
    }
    if (filters.name) params.name = filters.name
    if (filters.city) params.city = filters.city
    if (filters.cuisine_id) params.cuisine_id = filters.cuisine_id
    if (filters.min_price) params.min_price = filters.min_price
    if (filters.max_price) params.max_price = filters.max_price
    if (filters.sort_by) params.sort_by = filters.sort_by
    return params
  })

  function syncRoute() {
    const query = {}
    Object.entries(filters).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null) return
      if (key === 'page' && value === 1) return
      query[key] = String(value)
    })
    router.replace({ query })
  }

  function apply(patch = {}) {
    Object.assign(filters, patch, { page: 1 })
    syncRoute()
  }

  function reset() {
    Object.assign(filters, DEFAULTS)
    syncRoute()
  }

  function setPage(page) {
    filters.page = page
    syncRoute()
  }

  return { filters, queryParams, apply, reset, setPage, syncRoute }
}
