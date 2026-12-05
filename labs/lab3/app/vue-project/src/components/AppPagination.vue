<template>
  <nav v-if="totalPages > 1" aria-label="Пагинация">
    <ul class="pagination justify-content-center">
      <li class="page-item" :class="{ disabled: page <= 1 }">
        <a class="page-link" href="#" @click.prevent="go(page - 1)">
          <i class="bi bi-chevron-left"></i>
        </a>
      </li>

      <li v-if="start > 1" class="page-item">
        <a class="page-link" href="#" @click.prevent="go(1)">1</a>
      </li>
      <li v-if="start > 2" class="page-item disabled"><span class="page-link">…</span></li>

      <li v-for="p in pages" :key="p" class="page-item" :class="{ active: p === page }">
        <a class="page-link" href="#" @click.prevent="go(p)">{{ p }}</a>
      </li>

      <li v-if="end < totalPages - 1" class="page-item disabled"><span class="page-link">…</span></li>
      <li v-if="end < totalPages" class="page-item">
        <a class="page-link" href="#" @click.prevent="go(totalPages)">{{ totalPages }}</a>
      </li>

      <li class="page-item" :class="{ disabled: page >= totalPages }">
        <a class="page-link" href="#" @click.prevent="go(page + 1)">
          <i class="bi bi-chevron-right"></i>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  total: { type: Number, required: true },
  page: { type: Number, required: true },
  pageSize: { type: Number, default: 9 },
})

const emit = defineEmits(['update:page'])

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const start = computed(() => Math.max(1, props.page - 2))
const end = computed(() => Math.min(totalPages.value, props.page + 2))

const pages = computed(() => {
  const list = []
  for (let p = start.value; p <= end.value; p++) list.push(p)
  return list
})

function go(target) {
  if (target >= 1 && target <= totalPages.value && target !== props.page) {
    emit('update:page', target)
  }
}
</script>
