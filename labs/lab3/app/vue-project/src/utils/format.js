import {
  CUISINES,
  CITIES,
  STATUS_LABELS,
  BOOKING_STATUS_LABELS,
} from '@/constants'

export function formatPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n) || n <= 0) return '—'
  return n.toLocaleString('ru-RU') + ' ₽'
}

export function formatDate(isoDate) {
  if (!isoDate) return '—'
  const [y, m, d] = String(isoDate).slice(0, 10).split('-')
  if (!y || !m || !d) return isoDate
  return `${d}.${m}.${y}`
}

export function formatTime(value) {
  if (!value) return '—'
  const s = String(value)
  if (s.indexOf('T') !== -1) {
    const t = s.slice(11, 16)
    return /^\d{2}:\d{2}$/.test(t) ? t : s
  }
  if (/^\d{2}:\d{2}/.test(s)) return s.slice(0, 5)
  return s
}

export function formatDateTime(value) {
  if (!value) return '—'
  const dt = new Date(value)
  if (Number.isNaN(dt.getTime())) return String(value)
  return (
    dt.toLocaleDateString('ru-RU') +
    ' ' +
    dt.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  )
}

export function initials(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parts.length) return '?'
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase()
}

export function cuisineName(id) {
  const c = CUISINES.find((x) => x.id === Number(id))
  return c ? c.name : '—'
}

export function cityLabel(city) {
  const c = CITIES.find((x) => x.value === city)
  return c ? c.label : city
}

export function statusLabel(status) {
  return STATUS_LABELS[status] || status || '—'
}

export function bookingStatusLabel(status) {
  const key = String(status || 'pending').toLowerCase()
  return BOOKING_STATUS_LABELS[key] || status || '—'
}

export function statusBadgeClass(status) {
  return (
    {
      open: 'open',
      closed: 'closed',
      maintenance: 'maintenance',
    }[status] || ''
  )
}

export function plural(n, one, few, many) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few
  return many
}

export function todayISO() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

const PHOTO_PALETTES = [
  ['#3a4356', '#1f2633', '#e8c268'],
  ['#4a3f35', '#241f19', '#d9b37c'],
  ['#35464a', '#182426', '#8fc3b4'],
  ['#4a3550', '#221426', '#d8a7e0'],
  ['#46543a', '#202b16', '#c3d8a7'],
  ['#544037', '#291c16', '#e0b3a0'],
  ['#3f4460', '#1b1e30', '#a8b8ff'],
  ['#4d3d28', '#241a0e', '#e8c268'],
]

export function restaurantPhoto(restaurant) {
  const palette = PHOTO_PALETTES[(Number(restaurant.id) || 0) % PHOTO_PALETTES.length]
  const letter = String(restaurant.name || '?').charAt(0).toUpperCase()
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
    '<defs>' +
    '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    `<stop offset="0%" stop-color="${palette[0]}"/>` +
    `<stop offset="100%" stop-color="${palette[1]}"/>` +
    '</linearGradient>' +
    '</defs>' +
    '<rect width="800" height="500" fill="url(#g)"/>' +
    `<circle cx="660" cy="90" r="160" fill="${palette[2]}" opacity="0.14"/>` +
    `<circle cx="120" cy="430" r="200" fill="${palette[2]}" opacity="0.10"/>` +
    '<text x="400" y="285" font-family="Georgia, serif" font-size="190" font-weight="bold" text-anchor="middle" ' +
    `fill="${palette[2]}" opacity="0.85">${letter}</text>` +
    '</svg>'
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
