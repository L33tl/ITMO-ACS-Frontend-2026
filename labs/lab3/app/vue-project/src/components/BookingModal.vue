<template>
  <teleport to="body">
    <div v-if="modelValue">
      <div
        class="tb-modal-backdrop"
        style="position:fixed;inset:0;background:rgba(19,23,32,.55);z-index:1050;"
        @click="close"
      ></div>

      <div class="modal d-block show" tabindex="-1" role="dialog" style="z-index:1055;">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content border-0 rounded-4 overflow-hidden">
            <template v-if="success">
              <div class="p-4 text-center text-white" style="background:linear-gradient(135deg,#2e9e6b,#1c7a50);">
                <div class="fs-1"><i class="bi bi-check-circle-fill"></i></div>
                <h4 class="mb-0">Столик забронирован!</h4>
              </div>
              <div class="modal-body p-4 text-center">
                <div class="d-flex justify-content-center gap-3 flex-wrap mb-3">
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Ресторан</div>
                    <div class="fw-bold">{{ success.restaurant }}</div>
                  </div>
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Дата</div>
                    <div class="fw-bold">{{ success.date }}</div>
                  </div>
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Время</div>
                    <div class="fw-bold">{{ success.time }}</div>
                  </div>
                </div>
                <div class="d-flex justify-content-center gap-3 flex-wrap mb-3">
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Гости</div>
                    <div class="fw-bold">{{ success.guests }}</div>
                  </div>
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Столик</div>
                    <div class="fw-bold">{{ success.table }}</div>
                  </div>
                  <div class="p-3 bg-light rounded-3">
                    <div class="meta-text small">Статус</div>
                    <div class="fw-bold text-success">{{ success.status }}</div>
                  </div>
                </div>
                <p class="meta-text small mb-4">
                  Детали брони доступны в
                  <router-link to="/profile" class="fw-bold" @click="close">личном кабинете</router-link>.
                </p>
                <button class="btn btn-gold w-100" @click="close">Отлично</button>
              </div>
            </template>

            <template v-else>
              <div class="modal-header border-0 p-4 pb-0">
                <div>
                  <h5 class="modal-title">
                    <i class="bi bi-calendar-plus me-2 text-gold"></i>Бронирование столика
                  </h5>
                  <div class="meta-text small">{{ restaurant.name }}</div>
                </div>
                <button type="button" class="btn-close" aria-label="Закрыть" @click="close"></button>
              </div>

              <div class="modal-body p-4">
                <div v-if="error" class="alert alert-danger py-2 small" role="alert">{{ error.message }}</div>

                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="form-label" for="bookDate">Дата</label>
                    <input id="bookDate" v-model="date" type="date" class="form-control" :min="minDate">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label" for="bookSlot">Время</label>
                    <select id="bookSlot" v-model.number="slotIndex" class="form-select">
                      <option v-for="(slot, i) in slots" :key="slot.label" :value="i">{{ slot.label }}</option>
                    </select>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label" for="bookGuests">Гости</label>
                    <select id="bookGuests" v-model.number="guests" class="form-select">
                      <option v-for="n in 10" :key="n" :value="n">
                        {{ n }} {{ plural(n, 'гость', 'гостя', 'гостей') }}
                      </option>
                    </select>
                  </div>
                </div>

                <div class="d-flex justify-content-end mt-3">
                  <button class="btn btn-outline-gold" :disabled="loadingTables" @click="onShowTables">
                    <span v-if="loadingTables" class="spinner-border spinner-border-sm me-1"></span>
                    <i v-else class="bi bi-table me-1"></i>Показать свободные столики
                  </button>
                </div>

                <div class="mt-3">
                  <div class="form-label mb-2">Выберите столик:</div>

                  <div v-if="loadingTables" class="py-3 text-center">
                    <div class="spinner-border spinner-border-sm text-warning" role="status"></div>
                  </div>

                  <div v-else-if="tables.length" class="row g-2">
                    <div v-for="table in tables" :key="table.id" class="col-6">
                      <div
                        class="table-option"
                        :class="{ selected: selectedTable && selectedTable.id === table.id }"
                        @click="selectTable(table)"
                      >
                        <div class="d-flex align-items-center gap-2">
                          <span class="table-capacity"><i class="bi bi-people-fill"></i> {{ table.capacity }}</span>
                        </div>
                        <div class="small mt-1">{{ table.label || 'Столик' }}</div>
                      </div>
                    </div>
                  </div>

                  <div v-else class="meta-text">
                    Укажите дату и количество гостей, затем нажмите «Показать свободные столики».
                  </div>
                </div>
              </div>

              <div class="modal-footer border-0 p-4 pt-0">
                <button class="btn btn-secondary" @click="close">Отмена</button>
                <button class="btn btn-gold" :disabled="!selectedTable || submitting" @click="onConfirm">
                  <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
                  <i v-else class="bi bi-check2-circle me-1"></i>Подтвердить бронирование
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, toRef, watch } from 'vue'
import { useBooking } from '@/composables/useBooking'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'

const props = defineProps({
  restaurant: { type: Object, required: true },
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'booked'])

const { formatDate, todayISO, plural } = useFormat()
const { push } = useToast()

const {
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
} = useBooking(toRef(props, 'restaurant'))

const success = ref(null)
const minDate = todayISO()

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      reset()
      success.value = null
    }
  },
)

function close() {
  emit('update:modelValue', false)
}

async function onShowTables() {
  await loadTables()
  if (error.value) push(error.value.message, 'warning')
}

async function onConfirm() {
  try {
    const created = await confirm()
    if (!created) return
    success.value = {
      restaurant: props.restaurant.name,
      date: formatDate(date.value),
      time: `${currentSlot.value.start} – ${currentSlot.value.end}`,
      guests: `${guests.value} ${plural(guests.value, 'гость', 'гостя', 'гостей')}`,
      table: `${selectedTable.value.label} (${selectedTable.value.capacity} мест)`,
      status: created.status || 'confirmed',
    }
    emit('booked')
  } catch (e) {
    push(e.message || 'Не удалось забронировать столик', 'danger')
  }
}
</script>
