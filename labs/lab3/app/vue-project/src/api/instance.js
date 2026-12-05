import axios from 'axios'
import { getToken } from '@/utils/storage'
import { pushToast } from '@/composables/useToast'
import { DEMO_FALLBACK, demoMode, demoRequest, enableDemo } from '@/api/demo'

const baseURL = (import.meta.env.VITE_API_BASE_URL || '') + '/api/v1'

const instance = axios.create({
  baseURL,
  timeout: 6000,
  headers: { 'Content-Type': 'application/json' },
})

function isUnavailable(error) {
  if (!error.response) return true
  return error.response.status >= 500
}

function normalizeError(error) {
  const response = error.response
  if (response) {
    const payload = response.data
    const detail = payload && (payload.detail || payload.message || payload.error)
    const message = typeof detail === 'string' ? detail : response.statusText || `HTTP ${response.status}`
    const normalized = new Error(message)
    normalized.status = response.status
    return normalized
  }
  const normalized = new Error(
    error.code === 'ECONNABORTED' ? 'Превышено время ожидания запроса' : 'Сервер API недоступен',
  )
  normalized.status = 0
  return normalized
}

instance.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`

  if (demoMode.value) {
    config.adapter = async () => ({
      data: demoRequest(config),
      status: 200,
      statusText: 'OK (demo)',
      headers: {},
      config,
    })
  }

  return config
})

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (DEMO_FALLBACK && isUnavailable(error)) {
      if (!demoMode.value) {
        pushToast('Демо-режим: API недоступен, используются локальные данные', 'warning')
      }
      enableDemo()
      const data = demoRequest(error.config)
      return Promise.resolve({
        data,
        status: 200,
        statusText: 'OK (demo)',
        headers: {},
        config: error.config,
      })
    }
    return Promise.reject(normalizeError(error))
  },
)

export default instance
