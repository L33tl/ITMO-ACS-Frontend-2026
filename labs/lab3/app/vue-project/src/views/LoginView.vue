<template>
  <main class="py-5">
    <div class="container" style="max-width: 480px;">
      <div class="card border-0 shadow rounded-4 overflow-hidden">
        <div class="p-4 text-center text-white" style="background:linear-gradient(135deg,#242c3b,#131720);">
          <div class="fs-1 text-gold"><i class="bi bi-person-circle"></i></div>
          <h2 class="mb-0">Вход в аккаунт</h2>
          <p class="text-white-50 mb-0">Рады видеть вас снова!</p>
        </div>

        <div class="card-body p-4">
          <div v-if="error" class="alert alert-danger py-2 small" role="alert">{{ error }}</div>

          <form novalidate @submit.prevent="onSubmit">
            <div class="mb-3">
              <label for="loginEmail" class="form-label">Email</label>
              <input
                id="loginEmail"
                v-model="email"
                type="email"
                class="form-control form-control-lg"
                placeholder="you@example.com"
              >
            </div>

            <div class="mb-4">
              <label for="loginPassword" class="form-label">Пароль</label>
              <div class="input-group">
                <input
                  id="loginPassword"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  class="form-control form-control-lg"
                  placeholder="Ваш пароль"
                >
                <button class="btn btn-outline-secondary" type="button" @click="showPassword = !showPassword">
                  <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
                </button>
              </div>
            </div>

            <button type="submit" class="btn btn-gold btn-lg w-100" :disabled="submitting">
              <span v-if="submitting" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Войти
            </button>
          </form>

          <hr class="my-4">
          <p class="text-center meta-text mb-0">
            Нет аккаунта?
            <router-link :to="{ name: 'register' }" class="fw-bold text-decoration-none">Зарегистрируйтесь</router-link>
          </p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const submitting = ref(false)

async function onSubmit() {
  error.value = ''

  if (!EMAIL_RE.test(email.value.trim())) {
    error.value = 'Введите корректный email'
    return
  }
  if (!password.value) {
    error.value = 'Введите пароль'
    return
  }

  submitting.value = true
  try {
    await login({ email: email.value.trim(), password: password.value })
    const next = route.query.next
    router.push(typeof next === 'string' && next ? next : { name: 'profile' })
  } catch (e) {
    error.value = e.message || 'Не удалось войти'
  } finally {
    submitting.value = false
  }
}
</script>
