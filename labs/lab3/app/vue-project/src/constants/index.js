export const PAGE_SIZE = 9

export const CUISINES = [
  { id: 1, name: 'Итальянская' },
  { id: 2, name: 'Японская' },
  { id: 3, name: 'Грузинская' },
  { id: 4, name: 'Мексиканская' },
  { id: 5, name: 'Французская' },
  { id: 6, name: 'Индийская' },
]

export const CITIES = [
  { value: 'Moscow', label: 'Москва' },
  { value: 'Saint Petersburg', label: 'Санкт-Петербург' },
  { value: 'Kazan', label: 'Казань' },
  { value: 'Sochi', label: 'Сочи' },
  { value: 'Novosibirsk', label: 'Новосибирск' },
]

export const SORTS = [
  { value: '', label: 'Сначала новые' },
  { value: 'rating_desc', label: 'По рейтингу ↓' },
  { value: 'avg_price_asc', label: 'По цене ↑' },
  { value: 'avg_price_desc', label: 'По цене ↓' },
  { value: 'name_asc', label: 'По имени (А–Я)' },
  { value: 'reviews_count_desc', label: 'По числу отзывов ↓' },
]

export const TIME_SLOTS = [
  { label: '12:00 – 14:00', start: '12:00', end: '14:00' },
  { label: '14:00 – 16:00', start: '14:00', end: '16:00' },
  { label: '18:00 – 20:00', start: '18:00', end: '20:00' },
  { label: '20:00 – 22:00', start: '20:00', end: '22:00' },
]

export const STATUS_LABELS = {
  open: 'Открыто',
  closed: 'Закрыто',
  maintenance: 'На обслуживании',
}

export const BOOKING_STATUS_LABELS = {
  pending: 'Ожидает',
  confirmed: 'Подтверждено',
  cancelled: 'Отменено',
  completed: 'Завершено',
}
