import { ref } from 'vue'
import { PAGE_SIZE } from '@/constants'

export const demoMode = ref(false)

export const DEMO_FALLBACK = import.meta.env.VITE_DEMO_FALLBACK !== 'false'

const DEMO = {
  restaurants: [
    {
      id: 1, cuisine_id: 1, name: 'Pasta Palace',
      description: 'Аутентичная итальянская паста и пицца из дровяной печи',
      city: 'Moscow', address: 'Арбат 1',
      avg_price_per_person: 2500, avg_rating: 4.5, reviews_count: 2,
      status: 'open',
    },
    {
      id: 2, cuisine_id: 2, name: 'Sakura Sushi',
      description: 'Свежие суши и роллы от японских шефов',
      city: 'Saint Petersburg', address: 'Невский проспект 24',
      avg_price_per_person: 3200, avg_rating: 4.0, reviews_count: 2,
      status: 'open',
    },
    {
      id: 3, cuisine_id: 3, name: 'Хачапури House',
      description: 'Традиционная грузинская кухня и домашнее вино',
      city: 'Kazan', address: 'Баумана 15',
      avg_price_per_person: 1800, avg_rating: 4.5, reviews_count: 2,
      status: 'open',
    },
    {
      id: 4, cuisine_id: 4, name: 'El Sombrero',
      description: 'Острая мексиканская кухня и коктейли',
      city: 'Moscow', address: 'Тверская 8',
      avg_price_per_person: 2700, avg_rating: 2.0, reviews_count: 1,
      status: 'closed',
    },
    {
      id: 5, cuisine_id: 5, name: 'Le Gourmet',
      description: 'Французская высокая кухня',
      city: 'Sochi', address: 'Морской переулок 3',
      avg_price_per_person: 6500, avg_rating: 4.5, reviews_count: 2,
      status: 'open',
    },
    {
      id: 6, cuisine_id: 6, name: 'Spicy Curry',
      description: 'Индийские карри и блюда из тандыра',
      city: 'Novosibirsk', address: 'Ленина 77',
      avg_price_per_person: 2100, avg_rating: 5.0, reviews_count: 1,
      status: 'maintenance',
    },
  ],

  menus: {
    1: [
      { id: 101, name: 'Маргарита', price: 850, category: 'Пицца' },
      { id: 102, name: 'Карбонара', price: 990, category: 'Паста' },
      { id: 103, name: 'Тирамису', price: 450, category: 'Десерт' },
    ],
    2: [
      { id: 201, name: 'Филадельфия ролл', price: 1200, category: 'Роллы' },
      { id: 202, name: 'Суши с лососем', price: 250, category: 'Суши' },
      { id: 203, name: 'Мисо суп', price: 390, category: 'Суп' },
    ],
    3: [
      { id: 301, name: 'Хачапури по-аджарски', price: 760, category: 'Выпечка' },
      { id: 302, name: 'Хинкали', price: 120, category: 'Горячее' },
      { id: 303, name: 'Лобио', price: 490, category: 'Закуска' },
    ],
    4: [
      { id: 401, name: 'Тако с говядиной', price: 680, category: 'Горячее' },
      { id: 402, name: 'Буррито', price: 790, category: 'Горячее' },
      { id: 403, name: 'Начос', price: 450, category: 'Закуска' },
    ],
    5: [
      { id: 501, name: 'Фуа-гра', price: 2400, category: 'Закуска' },
      { id: 502, name: 'Утиная грудка', price: 3200, category: 'Горячее' },
      { id: 503, name: 'Крем-брюле', price: 950, category: 'Десерт' },
    ],
    6: [
      { id: 601, name: 'Чикен карри', price: 890, category: 'Горячее' },
      { id: 602, name: 'Наан', price: 190, category: 'Хлеб' },
      { id: 603, name: 'Палак панир', price: 760, category: 'Вегетарианское' },
    ],
  },

  tables: {
    1: [
      { id: 11, restaurant_id: 1, capacity: 2, label: 'У окна' },
      { id: 12, restaurant_id: 1, capacity: 4, label: 'Семейный' },
      { id: 13, restaurant_id: 1, capacity: 6, label: 'VIP' },
    ],
    2: [
      { id: 21, restaurant_id: 2, capacity: 2, label: 'S1' },
      { id: 22, restaurant_id: 2, capacity: 4, label: 'S2' },
      { id: 23, restaurant_id: 2, capacity: 8, label: 'Tatami' },
    ],
    3: [
      { id: 31, restaurant_id: 3, capacity: 4, label: 'Грузинский зал' },
      { id: 32, restaurant_id: 3, capacity: 10, label: 'Большой стол' },
    ],
    4: [
      { id: 41, restaurant_id: 4, capacity: 2, label: 'Бар' },
      { id: 42, restaurant_id: 4, capacity: 6, label: 'Fiesta' },
    ],
    5: [
      { id: 51, restaurant_id: 5, capacity: 2, label: 'Терраса' },
      { id: 52, restaurant_id: 5, capacity: 4, label: 'Панорамный' },
    ],
    6: [
      { id: 61, restaurant_id: 6, capacity: 4, label: 'Curry Hall' },
      { id: 62, restaurant_id: 6, capacity: 8, label: 'Family Combo' },
    ],
  },

  reviews: {
    1: [
      { id: 101, user_id: 1, booking_id: 101, rating: 5, comment: 'Отличная паста и очень уютная атмосфера' },
      { id: 102, user_id: 1, booking_id: 102, rating: 4, comment: 'Пицца вкусная, но пришлось немного подождать' },
    ],
    2: [
      { id: 103, user_id: 1, booking_id: 103, rating: 5, comment: 'Лучшие роллы в городе' },
      { id: 104, user_id: 1, booking_id: 104, rating: 3, comment: 'Нормально, но дороговато' },
    ],
    3: [
      { id: 105, user_id: 1, booking_id: 105, rating: 5, comment: 'Очень вкусные хинкали' },
      { id: 106, user_id: 1, booking_id: 106, rating: 4, comment: 'Приятная атмосфера и живая музыка' },
    ],
    4: [
      { id: 107, user_id: 1, booking_id: 107, rating: 2, comment: 'Слишком остро и шумно' },
    ],
    5: [
      { id: 108, user_id: 1, booking_id: 108, rating: 5, comment: 'Потрясающий сервис' },
      { id: 109, user_id: 1, booking_id: 109, rating: 4, comment: 'Красивое место для ужина' },
    ],
    6: [
      { id: 110, user_id: 1, booking_id: 110, rating: 5, comment: 'Очень ароматное карри' },
    ],
  },
}

const LS_USERS = 'stolik_demo_users'
const LS_BOOKINGS = 'stolik_demo_bookings'
const LS_REVIEWS = 'stolik_demo_reviews'

function lsGet(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
function lsUsers() {
  return lsGet(LS_USERS) || []
}
function lsBookings() {
  return lsGet(LS_BOOKINGS) || []
}
function lsReviews() {
  return lsGet(LS_REVIEWS) || []
}

class DemoError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function userIdFromToken(token) {
  if (!token || !token.startsWith('demo-')) return null
  const id = parseInt(token.split('-')[1], 10)
  return Number.isNaN(id) ? null : id
}

export function demoRestaurants() {
  return DEMO.restaurants.map((r) => ({ ...r }))
}

export function demoMenu(restaurantId) {
  return DEMO.menus[restaurantId] || []
}

const demo = {
  request(path, options = {}) {
    const method = (options.method || 'GET').toUpperCase()
    const body = options.body ? JSON.parse(options.body) : null
    let token = (options.headers && options.headers.Authorization) || ''
    if (token.indexOf('Bearer ') === 0) token = token.slice(7)

    const qIndex = path.indexOf('?')
    const query = qIndex >= 0 ? path.slice(qIndex + 1) : ''
    const pathname = qIndex >= 0 ? path.slice(0, qIndex) : path
    const normalized = pathname.replace(/\/+$/, '') || '/'

    if (method === 'POST' && normalized === '/auth/register') return this.register(body)
    if (method === 'POST' && normalized === '/auth/login') return this.login(body)

    let m = normalized.match(/^\/catalog\/restaurants\/(\d+)\/tables$/)
    if (method === 'GET' && m) return this.tables(parseInt(m[1], 10), this.parseQuery(query))

    m = normalized.match(/^\/catalog\/restaurants\/(\d+)\/menu$/)
    if (method === 'GET' && m) return DEMO.menus[parseInt(m[1], 10)] || []

    m = normalized.match(/^\/catalog\/restaurants\/(\d+)$/)
    if (method === 'GET' && m) return this.restaurant(parseInt(m[1], 10))

    if (method === 'GET' && normalized === '/catalog/restaurants') {
      return this.listRestaurants(this.parseQuery(query))
    }

    m = normalized.match(/^\/restaurants\/(\d+)\/reviews$/)
    if (method === 'GET' && m) return this.reviews(parseInt(m[1], 10))

    if (method === 'POST' && normalized === '/reviews') return this.createReview(body, token)
    if (method === 'GET' && normalized === '/bookings') return this.bookings(token)
    if (method === 'POST' && normalized === '/bookings') return this.createBooking(body, token)

    throw new DemoError(404, 'Неизвестный запрос: ' + path)
  },

  parseQuery(raw) {
    const q = {}
    new URLSearchParams(raw || '').forEach((v, k) => {
      q[k] = v
    })
    return q
  },

  register(body) {
    if (!body || !body.email || !body.password || !body.full_name || !body.phone) {
      throw new DemoError(400, 'Заполните все поля')
    }
    const users = lsUsers()
    if (users.some((u) => u.email.toLowerCase() === body.email.toLowerCase())) {
      throw new DemoError(409, 'Пользователь с таким email уже существует')
    }
    const user = {
      id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
      email: body.email,
      password: body.password,
      full_name: body.full_name,
      phone: body.phone,
      role: 'guest',
      created_at: new Date().toISOString(),
    }
    users.push(user)
    lsSet(LS_USERS, users)
    return { access_token: 'demo-' + user.id + '-' + Date.now(), user }
  },

  login(body) {
    const users = lsUsers()
    const user = users.find((u) => u.email.toLowerCase() === (body.email || '').toLowerCase())
    if (!user || user.password !== body.password) {
      throw new DemoError(401, 'Неверный email или пароль')
    }
    return { access_token: 'demo-' + user.id + '-' + Date.now(), user }
  },

  listRestaurants(q) {
    let items = this.restaurants()
    if (q.name) items = items.filter((r) => r.name.toLowerCase().includes(q.name.toLowerCase()))
    if (q.city) items = items.filter((r) => r.city === q.city)
    if (q.cuisine_id) items = items.filter((r) => r.cuisine_id === parseInt(q.cuisine_id, 10))
    if (parseFloat(q.min_price) > 0) {
      items = items.filter((r) => (r.avg_price_per_person || 0) >= parseFloat(q.min_price))
    }
    if (parseFloat(q.max_price) > 0) {
      items = items.filter((r) => (r.avg_price_per_person || 0) <= parseFloat(q.max_price))
    }

    switch (q.sort_by) {
      case 'avg_price_asc': items.sort((a, b) => (a.avg_price_per_person || 0) - (b.avg_price_per_person || 0)); break
      case 'avg_price_desc': items.sort((a, b) => (b.avg_price_per_person || 0) - (a.avg_price_per_person || 0)); break
      case 'name_asc': items.sort((a, b) => a.name.localeCompare(b.name, 'ru')); break
      case 'rating_desc': items.sort((a, b) => b.avg_rating - a.avg_rating); break
      case 'reviews_count_desc': items.sort((a, b) => b.reviews_count - a.reviews_count); break
      default: items.sort((a, b) => b.id - a.id)
    }

    const total = items.length
    const limit = parseInt(q.limit, 10) > 0 ? parseInt(q.limit, 10) : PAGE_SIZE
    const offset = parseInt(q.offset, 10) > 0 ? parseInt(q.offset, 10) : 0
    return { total, items: items.slice(offset, offset + limit) }
  },

  restaurants() {
    return DEMO.restaurants.map((r) => ({ ...r }))
  },

  restaurant(id) {
    const r = this.restaurants().find((x) => x.id === id)
    if (!r) throw new DemoError(404, 'Ресторан не найден')
    return r
  },

  tables(restaurantId, q) {
    const minCapacity = parseInt(q.capacity, 10) > 0 ? parseInt(q.capacity, 10) : 1
    const date = q.date || ''
    const all = (DEMO.tables[restaurantId] || []).filter((t) => t.capacity >= minCapacity)
    if (!date) return all
    const busy = new Set(
      lsBookings()
        .filter(
          (b) =>
            b.restaurant_id === restaurantId &&
            b.booking_date === date &&
            b.status !== 'cancelled',
        )
        .map((b) => b.table_id),
    )
    return all.filter((t) => !busy.has(t.id))
  },

  reviews(restaurantId) {
    const seeded = DEMO.reviews[restaurantId] || []
    const added = lsReviews().filter((r) => r.restaurant_id === restaurantId)
    return [...added, ...seeded].sort((a, b) => b.id - a.id)
  },

  createReview(body, token) {
    const uid = userIdFromToken(token)
    if (uid === null) throw new DemoError(401, 'Требуется авторизация')
    const rating = parseInt(body.rating, 10)
    if (!rating || rating < 1 || rating > 5) throw new DemoError(400, 'Оценка должна быть от 1 до 5')
    const list = lsReviews()
    const review = {
      id: list.length ? Math.max(...list.map((r) => r.id)) + 1 : 1000,
      user_id: uid,
      restaurant_id: body.restaurant_id,
      booking_id: body.booking_id || 0,
      rating,
      comment: body.comment || null,
      created_at: new Date().toISOString(),
    }
    list.push(review)
    lsSet(LS_REVIEWS, list)
    return review
  },

  bookings(token) {
    const uid = userIdFromToken(token)
    if (uid === null) throw new DemoError(401, 'Требуется авторизация')
    return lsBookings()
      .filter((b) => b.user_id === uid)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
  },

  createBooking(body, token) {
    const uid = userIdFromToken(token)
    if (uid === null) throw new DemoError(401, 'Требуется авторизация')

    const table = Object.values(DEMO.tables)
      .flat()
      .find((t) => t.id === parseInt(body.table_id, 10))
    if (!table) throw new DemoError(400, 'Некорректный столик')

    if (parseInt(body.guests_count, 10) > table.capacity) {
      throw new DemoError(422, 'Число гостей превышает вместимость столика')
    }

    const list = lsBookings()
    const booking = {
      id: list.length ? Math.max(...list.map((b) => b.id)) + 1 : 1,
      user_id: uid,
      restaurant_id: parseInt(body.restaurant_id, 10),
      table_id: parseInt(body.table_id, 10),
      booking_date: body.booking_date,
      start_time: body.start_time,
      end_time: body.end_time,
      guests_count: parseInt(body.guests_count, 10),
      status: body.status || 'pending',
      created_at: new Date().toISOString(),
    }
    list.push(booking)
    lsSet(LS_BOOKINGS, list)
    return booking
  },
}

export function demoRequest(config) {
  const method = (config.method || 'get').toUpperCase()
  const params = config.params || {}
  const qs = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v))
  })
  const query = qs.toString()
  const fullPath = (config.url || '/') + (query ? '?' + query : '')

  let body = config.data
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = null
    }
  }

  return demo.request(fullPath, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: config.headers || {},
  })
}

export function enableDemo() {
  demoMode.value = true
}
