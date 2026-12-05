import { ref, computed } from 'vue'
import { catalogApi, bookingsApi } from '@/api'
import { TIME_SLOTS } from '@/constants'
import { todayISO } from '@/utils/format'

export function useBooking(restaurant) {
  const slots = TIME_SLOTS

  const date = ref(todayISO())
  const guests = ref(2)
  const slotIndex = ref(2)
  const tables = ref([])
  const selectedTable = ref(null)
  const loadingTables = ref(false)
  const submitting = ref(false)
  const error = ref(null)

  const currentSlot = computed(() => slots[slotIndex.value])

  function reset() {
    date.value = todayISO()
    guests.value = 2
    slotIndex.value = 2
    tables.value = []
    selectedTable.value = null
    error.value = null
  }

  async function loadTables() {
    error.value = null
    selectedTable.value = null

    if (!date.value) {
      error.value = new Error('Выберите дату бронирования')
      return
    }

    loadingTables.value = true
    try {
      const data = await catalogApi.getTables(restaurant.value.id, {
        capacity: guests.value,
        date: date.value,
        startTime: currentSlot.value.start,
        endTime: currentSlot.value.end,
      })
      tables.value = Array.isArray(data) ? data : []
    } catch (e) {
      error.value = e
      tables.value = []
    } finally {
      loadingTables.value = false
    }
  }

  function selectTable(table) {
    selectedTable.value = table
  }

  async function confirm() {
    if (!selectedTable.value) return null
    submitting.value = true
    error.value = null
    try {
      return await bookingsApi.create({
        restaurant_id: restaurant.value.id,
        table_id: selectedTable.value.id,
        booking_date: date.value,
        start_time: currentSlot.value.start,
        end_time: currentSlot.value.end,
        guests_count: guests.value,
        status: 'confirmed',
      })
    } catch (e) {
      error.value = e
      throw e
    } finally {
      submitting.value = false
    }
  }

  return {
    date,
    guests,
    slotIndex,
    slots,
    currentSlot,
    tables,
    selectedTable,
    loadingTables,
    submitting,
    error,
    reset,
    loadTables,
    selectTable,
    confirm,
  }
}
