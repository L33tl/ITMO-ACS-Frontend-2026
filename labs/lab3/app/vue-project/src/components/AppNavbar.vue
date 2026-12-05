<template>
  <nav class="navbar navbar-expand-lg navbar-dark navbar-tb fixed-top">
    <div class="container">
      <router-link class="navbar-brand" to="/">
        <i class="bi bi-egg-fried brand-icon"></i>Столик
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Открыть меню"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/" active-class="active">Главная</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/restaurants" active-class="active">Рестораны</router-link>
          </li>
        </ul>

        <div v-if="!isAuthed" class="d-flex align-items-center gap-2">
          <router-link to="/login" class="btn btn-outline-gold btn-sm">Вход</router-link>
          <router-link to="/register" class="btn btn-gold btn-sm">Регистрация</router-link>
        </div>

        <div v-else class="d-flex align-items-center gap-2">
          <router-link to="/profile" class="d-flex align-items-center gap-2 text-white text-decoration-none">
            <span class="avatar-sm">{{ userInitials }}</span>
            <span class="d-none d-md-inline">{{ userName }}</span>
          </router-link>
          <button type="button" class="btn btn-outline-light-soft btn-sm" title="Выйти" @click="onLogout">
            <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { initials } from '@/utils/format'

const router = useRouter()
const { user, isAuthed, logout } = useAuth()

const userName = computed(() => (user.value ? user.value.full_name : ''))
const userInitials = computed(() => initials(userName.value))

function onLogout() {
  logout()
  router.push('/')
}
</script>
