# Лабораторная работа №3: «Столик» на Vue.js

Миграция приложения «Столик» (бронирование столиков в ресторанах) из ЛР1/ЛР2
в **одностраничное приложение (SPA) на Vue 3** с использованием **Vue Router**,
**axios** и компонентного подхода. Backend — API-шлюз из ЛР2 (`lab-2`),
эндпоинты `/api/v1/...`.

---

## Выполнение требований задания

| Требование | Реализация |
|---|---|
| **Подключён роутер** | [`src/router/index.js`](app/vue-project/src/router/index.js): `createRouter` + `createWebHistory`, 6 маршрутов, ленивая загрузка вью, `beforeEach`-guard для `/profile` |
| **Работа с внешним API через axios** | [`src/api/instance.js`](app/vue-project/src/api/instance.js): инстанс axios с `baseURL`, таймаутом, интерсепторами (JWT-заголовок, обработка ошибок, демо-fallback). Ресурсные классы: [`auth.js`](app/vue-project/src/api/auth.js), [`catalog.js`](app/vue-project/src/api/catalog.js), [`bookings.js`](app/vue-project/src/api/bookings.js), [`reviews.js`](app/vue-project/src/api/reviews.js) |
| **Разделение на компоненты** | `layouts/BaseLayout`, `components/*` (Navbar, Footer, RestaurantCard, StarRating, BookingModal, ReviewForm, состояния загрузки/пустоты/ошибки, пагинация, тосты) и `views/*` (страницы) |
| **Composables для повторного функционала** | `composables/*`: `useAuth`, `useAsync`, `useFormat`, `useRestaurantFilters`, `useBooking`, `useToast` |

---

## Страницы (маршруты)

| Путь | Имя | Компонент | Описание |
|---|---|---|---|
| `/` | home | [`HomeView.vue`](app/vue-project/src/views/HomeView.vue) | Hero с быстрым поиском, статистика, популярные рестораны, «как это работает», кухни |
| `/restaurants` | restaurants | [`RestaurantsView.vue`](app/vue-project/src/views/RestaurantsView.vue) | Фильтры (название, кухня, город, цена, сортировка), пагинация, синхронизация с URL |
| `/restaurants/:id` | restaurant | [`RestaurantView.vue`](app/vue-project/src/views/RestaurantView.vue) | Баннер, плитки информации, меню, фото, отзывы + форма, бронирование столика |
| `/login` | login | [`LoginView.vue`](app/vue-project/src/views/LoginView.vue) | Вход с валидацией |
| `/register` | register | [`RegisterView.vue`](app/vue-project/src/views/RegisterView.vue) | Регистрация (ФИО, email, телефон, пароль) |
| `/profile` | profile | [`ProfileView.vue`](app/vue-project/src/views/ProfileView.vue) | Личный кабинет: данные пользователя + история бронирований (защищён guard) |

---

## Структура

```
labs/lab3/
├── Dockerfile, nginx.conf, docker-compose.yml, docker-compose.prod.yml
└── app/vue-project/
    ├── index.html, vite.config.js, package.json, jsconfig.json
    └── src/
        ├── main.js, App.vue
        ├── assets/main.css          — тёмно-золотая тема (перенесена из ЛР1)
        ├── constants/index.js       — кухни, города, сортировки, таймслоты
        ├── utils/
        │   ├── storage.js           — сессия/JWT в localStorage
        │   └── format.js            — форматирование, «фото» ресторанов (SVG)
        ├── api/
        │   ├── instance.js          — axios + интерсепторы + демо-fallback
        │   ├── demo.js              — демо-данные и обработчик (офлайн-режим)
        │   ├── auth.js, catalog.js, bookings.js, reviews.js, index.js
        ├── stores/
        │   ├── index.js             — Pinia
        │   └── auth.js              — стор авторизации (токен, пользователь)
        ├── composables/
        │   ├── useAuth.js           — доступ к стору авторизации
        │   ├── useAsync.js          — loading/error вокруг async-задачи
        │   ├── useFormat.js         — форматтеры для шаблонов
        │   ├── useRestaurantFilters.js — состояние фильтров ↔ URL, пагинация
        │   ├── useBooking.js        — сценарий бронирования (столики, выбор, создание)
        │   └── useToast.js          — всплывающие уведомления
        ├── layouts/BaseLayout.vue   — Navbar + слот + Footer + баннер демо-режима
        ├── components/              — переиспользуемые компоненты
        └── views/                   — страницы-маршруты
```

---

## Как запустить

### Вариант 1. Docker (рекомендуется, с реальным backend)

Backend поднят в `ITMO-ACS-Backend-2026-A/.../lab-2` (API-шлюз слушает
`http://localhost`). Соберите и запустите фронтенд:

```bash
cd labs/lab3
docker compose up -d --build
```

Сайт откроется на **http://localhost:8080**. nginx раздаёт собранный `dist/`
и проксирует `/api/*` на API-шлюз через `host.docker.internal:80` — CORS не мешает.

Остановка: `docker compose down`.

### Вариант 2. Локальный dev-сервер (Vite)

```bash
cd labs/lab3/app/vue-project
npm install
npm run dev          # http://localhost:8080
```

Vite проксирует `/api` на `VITE_API_PROXY_TARGET` (по умолчанию
`http://localhost:80`). Переопределяется в `.env` (см. `.env.example`).

### Демо-режим

Если API недоступен (нет backend / ошибка сети), axios-интерсептор
автоматически переключает приложение в **демо-режим**: данные берутся из
[`src/api/demo.js`](app/vue-project/src/api/demo.js) (копия seed-данных backend),
регистрация/бронирование/отзывы сохраняются в `localStorage`. Сверху появляется
жёлтый баннер, а также всплывает уведомление. Отключить можно
`VITE_DEMO_FALLBACK=false`.

---

## API (lab-2, через прокси)

| Метод | Путь | Назначение | Авторизация |
|---|---|---|---|
| POST | `/auth/register` | Регистрация | нет |
| POST | `/auth/login` | Вход | нет |
| GET | `/catalog/restaurants` | Список с фильтрами | нет |
| GET | `/catalog/restaurants/{id}` | Карточка ресторана | нет |
| GET | `/catalog/restaurants/{id}/tables` | Свободные столики | нет |
| GET | `/restaurants/{id}/reviews` | Отзывы | нет |
| GET | `/bookings` | История бронирований | Bearer JWT |
| POST | `/bookings` | Создать бронь | Bearer JWT |
| POST | `/reviews` | Оставить отзыв | Bearer JWT |

Примечания: меню в backend не вынесено в публичный эндпоинт, поэтому
используется набор блюд из seed-данных; «фотографии» — инлайновые SVG-плейсхолдеры
(эндпоинта изображений нет).

---

## Технологии

- **Vue 3** (Composition API, `<script setup>`), **Vue Router**, **Pinia**.
- **axios** — HTTP-клиент с интерсепторами.
- **Vite** — сборка и dev-сервер.
- **Bootstrap 5** + Bootstrap Icons — вёрстка и тема из ЛР1.
