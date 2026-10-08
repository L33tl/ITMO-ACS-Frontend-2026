window.APP_CONFIG = {
  API_BASE_URL: "",
  API_PREFIX: "/api/v1",

  USE_DEMO_FALLBACK: true,

  PAGE_SIZE: 9,

  CUISINES: [
    { id: 1, name: "Итальянская" },
    { id: 2, name: "Японская" },
    { id: 3, name: "Грузинская" },
    { id: 4, name: "Мексиканская" },
    { id: 5, name: "Французская" },
    { id: 6, name: "Индийская" },
  ],

  CITIES: [
    { value: "Moscow", label: "Москва" },
    { value: "Saint Petersburg", label: "Санкт-Петербург" },
    { value: "Kazan", label: "Казань" },
    { value: "Sochi", label: "Сочи" },
    { value: "Novosibirsk", label: "Новосибирск" },
  ],

  SORTS: [
    { value: "", label: "Сначала новые" },
    { value: "rating_desc", label: "По рейтингу ↓" },
    { value: "avg_price_asc", label: "По цене ↑" },
    { value: "avg_price_desc", label: "По цене ↓" },
    { value: "name_asc", label: "По имени (А–Я)" },
    { value: "reviews_count_desc", label: "По числу отзывов ↓" },
  ],

  TIME_SLOTS: [
    { label: "12:00 – 14:00", start: "12:00", end: "14:00" },
    { label: "14:00 – 16:00", start: "14:00", end: "16:00" },
    { label: "18:00 – 20:00", start: "18:00", end: "20:00" },
    { label: "20:00 – 22:00", start: "20:00", end: "22:00" },
  ],

  STATUS_LABELS: {
    open: "Открыто",
    closed: "Закрыто",
    maintenance: "На обслуживании",
  },

    DEMO: {
    restaurants: [
      {
        id: 1, cuisine_id: 1, name: "Pasta Palace",
        description: "Аутентичная итальянская паста и пицца из дровяной печи",
        city: "Moscow", address: "Арбат 1",
        avg_price_per_person: 2500, avg_rating: 4.5, reviews_count: 2,
        status: "open",
      },
      {
        id: 2, cuisine_id: 2, name: "Sakura Sushi",
        description: "Свежие суши и роллы от японских шефов",
        city: "Saint Petersburg", address: "Невский проспект 24",
        avg_price_per_person: 3200, avg_rating: 4.0, reviews_count: 2,
        status: "open",
      },
      {
        id: 3, cuisine_id: 3, name: "Хачапури House",
        description: "Традиционная грузинская кухня и домашнее вино",
        city: "Kazan", address: "Баумана 15",
        avg_price_per_person: 1800, avg_rating: 4.5, reviews_count: 2,
        status: "open",
      },
      {
        id: 4, cuisine_id: 4, name: "El Sombrero",
        description: "Острая мексиканская кухня и коктейли",
        city: "Moscow", address: "Тверская 8",
        avg_price_per_person: 2700, avg_rating: 2.0, reviews_count: 1,
        status: "closed",
      },
      {
        id: 5, cuisine_id: 5, name: "Le Gourmet",
        description: "Французская высокая кухня",
        city: "Sochi", address: "Морской переулок 3",
        avg_price_per_person: 6500, avg_rating: 4.5, reviews_count: 2,
        status: "open",
      },
      {
        id: 6, cuisine_id: 6, name: "Spicy Curry",
        description: "Индийские карри и блюда из тандыра",
        city: "Novosibirsk", address: "Ленина 77",
        avg_price_per_person: 2100, avg_rating: 5.0, reviews_count: 1,
        status: "maintenance",
      },
    ],

    menus: {
      1: [
        { id: 101, name: "Маргарита", price: 850, category: "Пицца" },
        { id: 102, name: "Карбонара", price: 990, category: "Паста" },
        { id: 103, name: "Тирамису", price: 450, category: "Десерт" },
      ],
      2: [
        { id: 201, name: "Филадельфия ролл", price: 1200, category: "Роллы" },
        { id: 202, name: "Суши с лососем", price: 250, category: "Суши" },
        { id: 203, name: "Мисо суп", price: 390, category: "Суп" },
      ],
      3: [
        { id: 301, name: "Хачапури по-аджарски", price: 760, category: "Выпечка" },
        { id: 302, name: "Хинкали", price: 120, category: "Горячее" },
        { id: 303, name: "Лобио", price: 490, category: "Закуска" },
      ],
      4: [
        { id: 401, name: "Тако с говядиной", price: 680, category: "Горячее" },
        { id: 402, name: "Буррито", price: 790, category: "Горячее" },
        { id: 403, name: "Начос", price: 450, category: "Закуска" },
      ],
      5: [
        { id: 501, name: "Фуа-гра", price: 2400, category: "Закуска" },
        { id: 502, name: "Утиная грудка", price: 3200, category: "Горячее" },
        { id: 503, name: "Крем-брюле", price: 950, category: "Десерт" },
      ],
      6: [
        { id: 601, name: "Чикен карри", price: 890, category: "Горячее" },
        { id: 602, name: "Наан", price: 190, category: "Хлеб" },
        { id: 603, name: "Палак панир", price: 760, category: "Вегетарианское" },
      ],
    },

    tables: {
      1: [
        { id: 11, restaurant_id: 1, capacity: 2, label: "У окна" },
        { id: 12, restaurant_id: 1, capacity: 4, label: "Семейный" },
        { id: 13, restaurant_id: 1, capacity: 6, label: "VIP" },
      ],
      2: [
        { id: 21, restaurant_id: 2, capacity: 2, label: "S1" },
        { id: 22, restaurant_id: 2, capacity: 4, label: "S2" },
        { id: 23, restaurant_id: 2, capacity: 8, label: "Tatami" },
      ],
      3: [
        { id: 31, restaurant_id: 3, capacity: 4, label: "Грузинский зал" },
        { id: 32, restaurant_id: 3, capacity: 10, label: "Большой стол" },
      ],
      4: [
        { id: 41, restaurant_id: 4, capacity: 2, label: "Бар" },
        { id: 42, restaurant_id: 4, capacity: 6, label: "Fiesta" },
      ],
      5: [
        { id: 51, restaurant_id: 5, capacity: 2, label: "Терраса" },
        { id: 52, restaurant_id: 5, capacity: 4, label: "Панорамный" },
      ],
      6: [
        { id: 61, restaurant_id: 6, capacity: 4, label: "Curry Hall" },
        { id: 62, restaurant_id: 6, capacity: 8, label: "Family Combo" },
      ],
    },

    reviews: {
      1: [
        { id: 101, user_id: 1, booking_id: 101, rating: 5, comment: "Отличная паста и очень уютная атмосфера" },
        { id: 102, user_id: 1, booking_id: 102, rating: 4, comment: "Пицца вкусная, но пришлось немного подождать" },
      ],
      2: [
        { id: 103, user_id: 1, booking_id: 103, rating: 5, comment: "Лучшие роллы в городе" },
        { id: 104, user_id: 1, booking_id: 104, rating: 3, comment: "Нормально, но дороговато" },
      ],
      3: [
        { id: 105, user_id: 1, booking_id: 105, rating: 5, comment: "Очень вкусные хинкали" },
        { id: 106, user_id: 1, booking_id: 106, rating: 4, comment: "Приятная атмосфера и живая музыка" },
      ],
      4: [
        { id: 107, user_id: 1, booking_id: 107, rating: 2, comment: "Слишком остро и шумно" },
      ],
      5: [
        { id: 108, user_id: 1, booking_id: 108, rating: 5, comment: "Потрясающий сервис" },
        { id: 109, user_id: 1, booking_id: 109, rating: 4, comment: "Красивое место для ужина" },
      ],
      6: [
        { id: 110, user_id: 1, booking_id: 110, rating: 5, comment: "Очень ароматное карри" },
      ],
    },
  },
};