<template>
  <div v-if="demoMode" class="demo-banner">
    <i class="bi bi-info-circle-fill"></i>
    <span>Демо-режим: API-сервер недоступен, используются локальные данные.</span>
  </div>
</template>

<script setup>
import { demoMode } from '@/api/demo'
</script>
