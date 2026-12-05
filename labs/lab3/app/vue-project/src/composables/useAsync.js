import { ref } from 'vue'

export function useAsync() {
  const loading = ref(false)
  const error = ref(null)

  async function run(task) {
    loading.value = true
    error.value = null
    try {
      return await task()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return { loading, error, run }
}
