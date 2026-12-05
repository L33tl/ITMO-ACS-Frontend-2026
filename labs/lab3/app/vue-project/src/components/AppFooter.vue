<template>
  <footer class="footer-tb pt-5 pb-4 mt-4">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="h5 text-white mb-2"><i class="bi bi-egg-fried text-gold me-1"></i>Столик</div>
          <p class="small mb-0">
            Сервис бронирования столиков в ресторанах: поиск по кухне, городу и цене,
            отзывы гостей и история бронирований.
          </p>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Разделы</h6>
          <ul class="list-unstyled small">
            <li class="mb-1"><router-link to="/">Главная</router-link></li>
            <li class="mb-1"><router-link to="/restaurants">Рестораны</router-link></li>
            <li class="mb-1"><router-link to="/profile">Личный кабинет</router-link></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Пользователю</h6>
          <ul class="list-unstyled small">
            <li class="mb-1"><router-link to="/login">Вход</router-link></li>
            <li class="mb-1"><router-link to="/register">Регистрация</router-link></li>
            <li class="mb-1"><router-link to="/restaurants">Поиск</router-link></li>
          </ul>
        </div>
        <div class="col-lg-4">
          <h6>Контакты</h6>
          <ul class="list-unstyled small">
            <li class="mb-1"><i class="bi bi-telephone me-2"></i>+7 (800) 555-01-23</li>
            <li class="mb-1"><i class="bi bi-envelope me-2"></i>hello@stolik.ru</li>
            <li class="mb-1"><i class="bi bi-geo-alt me-2"></i>Санкт-Петербург, ул. Программистов, 1</li>
          </ul>
        </div>
      </div>
      <hr class="border-secondary my-4">
      <div class="text-center small">© 2026 «Столик». Лабораторная работа №3: Vue.js SPA.</div>
    </div>
  </footer>
</template>

<script setup></script>
