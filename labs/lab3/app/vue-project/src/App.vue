<template>
  <base-layout>
    <router-view />
  </base-layout>
  <toast-host />
</template>

<script setup>
import BaseLayout from '@/layouts/BaseLayout.vue'
import ToastHost from '@/components/ToastHost.vue'
</script>
