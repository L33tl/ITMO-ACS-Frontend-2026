<template>
  <main class="py-5">
    <div class="container" style="max-width: 520px;">
      <div class="card border-0 shadow rounded-4 overflow-hidden">
        <div class="p-4 text-center text-white" style="background:linear-gradient(135deg,#242c3b,#131720);">
          <div class="fs-1 text-gold"><i class="bi bi-person-plus"></i></div>
          <h2 class="mb-0">Регистрация</h2>
          <p class="text-white-50 mb-0">Создайте аккаунт, чтобы бронировать столики</p>
        </div>

        <div class="card-body p-4">
          <div v-if="error" class="alert alert-danger py-2 small" role="alert">{{ error }}</div>

          <form novalidate @submit.prevent="onSubmit">
            <div class="mb-3">
              <label for="regName" class="form-label">ФИО</label>
              <input id="regName" v-model="fullName" type="text" class="form-control form-control-lg" placeholder="Иван Иванов">
            </div>

            <div class="mb-3">
              <label for="regEmail" class="form-label">Email</label>
              <input id="regEmail" v-model="email" type="email" class="form-control form-control-lg" placeholder="you@example.com">
            </div>

            <div class="mb-3">
              <label for="regPhone" class="form-label">Телефон</label>
              <input id="regPhone" v-model="phone" type="tel" class="form-control form-control-lg" placeholder="+7 (900) 000-00-00">
            </div>

            <div class="mb-3">
              <label for="regPassword" class="form-label">Пароль</label>
              <div class="input-group">
                <input
                  id="regPassword"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  class="form-control form-control-lg"
                  placeholder="Минимум 6 символов"
                >
                <button class="btn btn-outline-secondary" type="button" @click="showPassword = !showPassword">
                  <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
                </button>
              </div>
            </div>

            <div class="mb-4">
              <label for="regPassword2" class="form-label">Повторите пароль</label>
              <input
                id="regPassword2"
                v-model="password2"
                type="password"
                class="form-control form-control-lg"
                placeholder="Ещё раз пароль"
              >
            </div>

            <button type="submit" class="btn btn-gold btn-lg w-100" :disabled="submitting">
              <span v-if="submitting" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Создать аккаунт
            </button>
          </form>

          <hr class="my-4">
          <p class="text-center meta-text mb-0">
            Уже есть аккаунт?
            <router-link :to="{ name: 'login' }" class="fw-bold text-decoration-none">Войдите</router-link>
          </p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { register } = useAuth()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fullName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const password2 = ref('')
const showPassword = ref(false)
const error = ref('')
const submitting = ref(false)

function validate() {
  if (fullName.value.trim().length < 2) return 'Введите имя (минимум 2 символа)'
  if (!EMAIL_RE.test(email.value.trim())) return 'Введите корректный email'
  if (phone.value.replace(/\D/g, '').length < 6) return 'Введите корректный телефон'
  if (password.value.length < 6) return 'Пароль должен быть не короче 6 символов'
  if (password.value !== password2.value) return 'Пароли не совпадают'
  return ''
}

async function onSubmit() {
  error.value = validate()
  if (error.value) return

  submitting.value = true
  try {
    await register({
      full_name: fullName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      password: password.value,
    })
    router.push({ name: 'profile' })
  } catch (e) {
    error.value = e.message || 'Не удалось зарегистрироваться'
  } finally {
    submitting.value = false
  }
}
</script>
